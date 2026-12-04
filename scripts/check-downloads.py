"""Check archive integrity and reject unreviewed files, without AWS or network access."""
from hashlib import sha256
from pathlib import Path
from shutil import copy2, copytree
from tempfile import TemporaryDirectory
from zipfile import ZipFile
import subprocess
import sys
import re
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parent.parent
DOWNLOADS = ROOT / "public/downloads"
MEMBERS = {"lambda-rollback/" + name for name in
           ["README.txt", "TERMS.txt", "release.py", "smoke.py", "test_release.py"]}

for workbook in DOWNLOADS.glob("*.xlsx"):
    with ZipFile(workbook) as archive:
        assert archive.testzip() is None, workbook.name
        for name in archive.namelist():
            assert not any(part in name.lower() for part in
                           ["vbaproject", "macrosheet", "externallinks/", "connections.xml", "querytables/", "embeddings/", "activex/"]), name
            if name.endswith(".rels"):
                for relation in ET.fromstring(archive.read(name)):
                    if relation.get("TargetMode") == "External":
                        assert relation.get("Type", "").endswith("/hyperlink"), name
                        assert relation.get("Target", "").startswith("https://"), name
            if name.startswith("xl/worksheets/") and name.endswith(".xml"):
                for formula in ET.fromstring(archive.read(name)).iter("{http://schemas.openxmlformats.org/spreadsheetml/2006/main}f"):
                    assert not re.search(r"\b(?:WEBSERVICE|RTD|CALL|EXEC|REGISTER\.ID)\s*\(|\[|\|", formula.text or "", re.I), name

with ZipFile(DOWNLOADS / "lambda-rollback-tests.zip") as archive:
    assert set(archive.namelist()) == MEMBERS and len(archive.namelist()) == len(MEMBERS)
    assert archive.testzip() is None
    for info in archive.infolist():
        assert (info.external_attr >> 16) & 0o170000 == 0o100000
        assert archive.read(info.filename) == (DOWNLOADS / info.filename).read_bytes(), info.filename
    with TemporaryDirectory(prefix="anrotex-download-tests-") as directory:
        archive.extractall(directory)  # Only the exact, checked member names above.
        subprocess.run([sys.executable, "-B", "-m", "unittest", "-v", "test_release"],
                       cwd=Path(directory) / "lambda-rollback", check=True)

for line in (DOWNLOADS / "SHA256SUMS.txt").read_text().splitlines():
    fingerprint, name = line.split("  ")
    assert sha256((DOWNLOADS / name).read_bytes()).hexdigest() == fingerprint, name

with TemporaryDirectory(prefix="anrotex-package-checks-") as directory:
    fixture = Path(directory)
    (fixture / "scripts").mkdir()
    target = fixture / "public/downloads"
    copytree(DOWNLOADS, target)
    script = fixture / "scripts/prepare-downloads.mjs"
    copy2(ROOT / "scripts/prepare-downloads.mjs", script)

    def prepare(succeeds):
        result = subprocess.run(["node", str(script)], capture_output=True, text=True)
        assert (result.returncode == 0) is succeeds, result.stderr
        if not succeeds:
            assert "Unreviewed" in result.stderr or "symbolic link" in result.stderr

    prepare(True)
    assert (target / "lambda-rollback-tests.zip").read_bytes() == (DOWNLOADS / "lambda-rollback-tests.zip").read_bytes()
    (target / "lambda-rollback-tests.zip").write_bytes(b"stale or replaced archive")
    prepare(True)
    assert (target / "lambda-rollback-tests.zip").read_bytes() == (DOWNLOADS / "lambda-rollback-tests.zip").read_bytes()
    extra = target / "unexpected.py"
    extra.write_text("raise RuntimeError('must never ship or execute')")
    prepare(False)
    extra.unlink()
    workflow = target / "node-ci.yml"
    workflow.unlink()
    workflow.symlink_to(DOWNLOADS / "node-ci.yml")
    prepare(False)
    workflow.unlink()
    copy2(DOWNLOADS / "node-ci.yml", workflow)
    real = fixture / "reviewed-downloads"
    target.rename(real)
    target.symlink_to(real, target_is_directory=True)
    prepare(False)

print("Archive, fingerprints, isolated tests and package rejection checks passed.")
