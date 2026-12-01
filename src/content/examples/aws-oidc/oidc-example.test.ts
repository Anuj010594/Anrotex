import { describe, expect, it } from "vitest";
import { load } from "js-yaml";
import policyText from "./trust-policy.json?raw";
import workflowText from "./check-identity.yml?raw";

const policy = JSON.parse(policyText);
const workflow = load(workflowText) as any;
const job = workflow.jobs["check-identity"];

describe("Published AWS OIDC examples", () => {
  it("trusts one exact repository environment and audience without wildcards", () => {
    expect(policy.Statement).toHaveLength(1);
    const statement = policy.Statement[0];
    expect(statement.Effect).toBe("Allow");
    expect(statement.Action).toBe("sts:AssumeRoleWithWebIdentity");
    expect(Object.keys(statement.Condition)).toEqual(["StringEquals"]);
    const conditions = statement.Condition.StringEquals;
    expect(Object.keys(conditions).sort()).toEqual([
      "token.actions.githubusercontent.com:aud",
      "token.actions.githubusercontent.com:sub",
    ]);
    expect(conditions["token.actions.githubusercontent.com:sub"]).toBe(
      `repo:example-team@123456/payments-api@654321:environment:${job.environment}`,
    );
    expect(policyText).not.toMatch(/[?*]/);
  });

  it("only runs manually from main with job-scoped token permission", () => {
    expect(workflow.on).toEqual({ workflow_dispatch: null });
    expect(workflow.permissions).toEqual({});
    expect(Object.keys(workflow.jobs)).toEqual(["check-identity"]);
    expect(job.if).toBe("github.ref == 'refs/heads/main'");
    expect(job.permissions).toEqual({ "id-token": "write" });
    expect(job["runs-on"]).toBe("ubuntu-24.04");
    expect(job["timeout-minutes"]).toBeLessThanOrEqual(5);
  });

  it("uses a pinned credentials action and a matching expected account", () => {
    const credentials = job.steps[0];
    expect(credentials.uses).toMatch(/^aws-actions\/configure-aws-credentials@[a-f0-9]{40}$/);
    const settings = credentials.with;
    const account = settings["allowed-account-ids"];
    expect(typeof account).toBe("string");
    expect(account).toMatch(/^\d{12}$/);
    expect(settings["role-to-assume"]).toBe(`arn:aws:iam::${account}:role/github-oidc-check`);
    expect(policy.Statement[0].Principal).toEqual({ Federated: `arn:aws:iam::${account}:oidc-provider/token.actions.githubusercontent.com` });
    expect(settings.audience).toBe(policy.Statement[0].Condition.StringEquals["token.actions.githubusercontent.com:aud"]);
    expect(settings.audience).toBe("sts.amazonaws.com");
    expect(settings["unset-current-credentials"]).toBe(true);
    expect(settings["role-duration-seconds"]).toBe(900);
    expect(settings).not.toHaveProperty("aws-access-key-id");
    expect(settings).not.toHaveProperty("aws-secret-access-key");
  });

  it("checks identity without checking out code or performing a deployment", () => {
    expect(job.steps).toHaveLength(2);
    expect(job.steps[1].run).toBe("aws sts get-caller-identity --query '{Account:Account,Arn:Arn}' --output json");
    expect(job.steps[1]).not.toHaveProperty("uses");
    expect(workflowText).not.toContain("secrets.");
  });
});
