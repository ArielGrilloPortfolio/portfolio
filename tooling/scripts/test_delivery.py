"""Exercise the actual Nginx configuration and release script in an isolated container."""
import shutil
import subprocess
import tempfile
import zipfile
from pathlib import Path

openssl = shutil.which("openssl") or r"C:\Program Files\Git\usr\bin\openssl.exe"
with tempfile.TemporaryDirectory() as tmp:
    work = Path(tmp)
    subprocess.run([openssl, "req", "-x509", "-newkey", "rsa:2048", "-nodes", "-days", "1",
                    "-subj", "/CN=www.arielgrillo.es", "-addext", "subjectAltName=DNS:www.arielgrillo.es",
                    "-keyout", "privkey.pem", "-out", "fullchain.pem"], cwd=tmp, check=True, stderr=subprocess.PIPE)
    with zipfile.ZipFile(work / "sample.zip", "w") as archive:
        archive.writestr("fixture.txt", "local test only")
    for script in ("deploy.sh", "test_delivery.sh"):
        (work / script).write_bytes(Path("tooling/scripts", script).read_bytes().replace(b"\r\n", b"\n"))
    subprocess.run(["docker", "run", "--rm", "--network", "none",
                    "-v", f"{work}:/fixtures:ro", "-v", f"{Path('frontend').resolve()}:/source:ro",
                    "--entrypoint", "sh", "nginx:stable-alpine@sha256:83cc137be6094da4a311e2882a048eb15d463ff06250f4c05dd611d27468bdce", "/fixtures/test_delivery.sh"],
                   check=True, timeout=120)
