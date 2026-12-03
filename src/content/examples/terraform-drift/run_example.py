# Copyright 2026 Anrotex IT Systems LLP.
# Learning and evaluation only: https://www.anrotex.com/downloads-policy
"""Run real Terraform plans against a temporary Moto AWS simulator."""
import json
import logging
import os
from pathlib import Path
import shutil
import subprocess
import tempfile

import boto3
from botocore.config import Config
import moto
from moto.server import ThreadedMotoServer


def require(condition, message):
    if not condition:
        raise RuntimeError(message)


def main():
    terraform = shutil.which("terraform")
    require(terraform is not None, "Install Terraform before running this example.")
    source = Path(__file__).with_name("main.tf").read_text()
    require('Owner = "platform"' in source, "Start with the unchanged main.tf example.")
    results = Path.cwd() / "drift-results"
    results.mkdir()  # Refuse to overwrite a previous run.
    logging.getLogger("werkzeug").setLevel(logging.ERROR)
    server = ThreadedMotoServer(ip_address="127.0.0.1", port=0, verbose=False)
    server.start()
    try:
        _, port = server.get_host_and_port()
        endpoint = f"http://127.0.0.1:{port}"
        # Do not inherit AWS profiles, Terraform arguments or proxy settings.
        env = {
            key: value for key, value in os.environ.items()
            if not key.startswith(("AWS_", "TF_")) and "proxy" not in key.lower()
        }
        env.update({"TF_IN_AUTOMATION": "1", "AWS_EC2_METADATA_DISABLED": "true"})
        ec2 = boto3.client(
            "ec2", region_name="us-east-1", endpoint_url=endpoint,
            aws_access_key_id="test", aws_secret_access_key="test",
            config=Config(proxies={}),
        )
        with tempfile.TemporaryDirectory(prefix="terraform-drift-") as directory:
            work = Path(directory)
            config = work / "main.tf"
            config.write_text(source)
            lock = Path(__file__).with_name(".terraform.lock.hcl")
            if lock.exists():
                shutil.copyfile(lock, work / lock.name)

            def run(*args, expected=0):
                result = subprocess.run(
                    [terraform, *args], cwd=work, env=env,
                    text=True, capture_output=True, timeout=180,
                )
                require(result.returncode == expected,
                        f"terraform {' '.join(args)} failed:\n{result.stdout}\n{result.stderr}")
                return result.stdout

            run("init", "-input=false", "-no-color")
            run("validate", "-no-color")
            versions = json.loads(run("version", "-json"))
            versions["moto_version"] = moto.__version__
            (results / "versions.json").write_text(json.dumps(versions, indent=2) + "\n")
            shutil.copyfile(work / ".terraform.lock.hcl", results / ".terraform.lock.hcl")
            variables = [f"-var=moto_port={port}"]

            def plan(name, expected, *extra):
                text = run("plan", "-input=false", "-no-color", "-detailed-exitcode",
                           f"-out={name}.tfplan", *variables, *extra, expected=expected)
                data = json.loads(run("show", "-json", f"{name}.tfplan"))
                (results / f"{name}.txt").write_text(text)
                (results / f"{name}.json").write_text(json.dumps(data, indent=2) + "\n")
                return data

            def changes(data):
                return [r for r in data.get("resource_changes", [])
                        if r["change"]["actions"] != ["no-op"]]

            def check_reversal(data):
                changed = changes(data)
                require(len(changed) == 1, "Expected only the example VPC to change.")
                change = changed[0]
                require(change["address"] == "aws_vpc.example", "Unexpected resource.")
                require(change["change"]["actions"] == ["update"], "Expected an in-place update.")
                require(change["change"]["before"]["tags"]["Owner"] == "on-call", "Missing manual change.")
                require(change["change"]["after"]["tags"]["Owner"] == "platform", "Missing proposed reversal.")

            plan("create", 2)
            run("apply", "-input=false", "-no-color", "create.tfplan")
            vpc_id = run("output", "-raw", "vpc_id").strip()
            require(not changes(plan("baseline", 0)), "Baseline should have no changes.")

            # This local API call makes the same tag change as editing it in a console.
            ec2.create_tags(Resources=[vpc_id], Tags=[{"Key": "Owner", "Value": "on-call"}])
            check_reversal(plan("before", 2))
            refresh = plan("refresh", 2, "-refresh-only")
            require(not changes(refresh), "Refresh-only must not plan a resource update.")
            run("apply", "-input=false", "-no-color", "refresh.tfplan")
            state = json.loads(run("show", "-json"))
            recorded = state["values"]["root_module"]["resources"][0]["values"]["tags"]["Owner"]
            require(recorded == "on-call", "Refresh did not record the changed tag.")
            require(config.read_text() == source, "Refresh unexpectedly changed the code.")
            check_reversal(plan("after-refresh", 2))

            config.write_text(source.replace('Owner = "platform"', 'Owner = "on-call"'))
            require(not changes(plan("after", 0)), "Updated code should have no changes.")
            actual = ec2.describe_vpcs(VpcIds=[vpc_id])["Vpcs"][0]
            require({t["Key"]: t["Value"] for t in actual["Tags"]}["Owner"] == "on-call",
                    "The manual change must still be present.")
            (results / "result.txt").write_text(
                "PASS: baseline has no changes.\n"
                "PASS: the manual tag change produces one in-place reversal.\n"
                "PASS: refresh updates state without changing configuration.\n"
                "PASS: the next normal plan still proposes the reversal.\n"
                "PASS: updating configuration produces no changes and keeps the tag.\n"
                "Environment: local Moto simulator; no AWS account used.\n"
            )
            print((results / "result.txt").read_text())
            print(f"Plan output saved in {results}")
    finally:
        server.stop()


if __name__ == "__main__":
    main()
