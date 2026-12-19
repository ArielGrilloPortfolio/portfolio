"""Launch the site's regression tests from the repository root."""
import os
import subprocess
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory="frontend", **kwargs)

    def log_message(self, *args):
        pass


out = Path(".local/ci")
out.mkdir(parents=True, exist_ok=True)
with ThreadingHTTPServer(("127.0.0.1", 0), Handler) as server:
    threading.Thread(target=server.serve_forever, daemon=True).start()
    env = dict(os.environ, TEST_SITE=f"http://127.0.0.1:{server.server_port}", REPORT_DIR=str(out))
    for suite in ("e01", "e03", "e04", "e05"):
        subprocess.run(["node", f"tooling/scripts/{suite}.cjs"], env=env, check=True)
    server.shutdown()
