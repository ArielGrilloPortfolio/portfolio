"""Validate the static site without contacting public download endpoints."""
import os
import re
import subprocess
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit, unquote

ROOT = Path("frontend")


class Page(HTMLParser):
    def __init__(self, path, source):
        super().__init__()
        self.ids = set()
        self.urls = []
        self.path = path
        self.feed(source)

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if "id" in attrs:
            if attrs["id"] in self.ids:
                raise ValueError(f"{self.path}: duplicate id {attrs['id']}")
            self.ids.add(attrs["id"])
        links = [attrs[k] for k in ("href", "src") if k in attrs]
        if "srcset" in attrs:
            links += [v.split()[0] for v in attrs["srcset"].split(",")]
        for link in links:
            url = urlsplit(urljoin("/" + self.path, link))
            if url.scheme and url.netloc != "www.arielgrillo.es":
                continue
            if url.path.startswith("/downloads/"):
                continue
            dest = unquote(url.path).lstrip("/")
            if url.path.endswith("/"):
                dest += "index.html"
            self.urls.append((dest, url.query, unquote(url.fragment)))


def validate(pages):
    for page in pages.values():
        for dest, _, anchor in page.urls:
            if not (ROOT / dest).is_file():
                raise ValueError(f"{page.path}: missing {dest}")
            if anchor and dest in pages and anchor not in pages[dest].ids:
                raise ValueError(f"{page.path}: missing {dest}#{anchor}")


def git(*args):
    return subprocess.check_output(["git", *args]).decode("utf8")


def check_cache(base, pages):
    if not re.fullmatch(r"[a-f0-9]{40}", base):
        raise ValueError("BASE_SHA must be a Git commit SHA")
    changed = set(git("diff", "--name-only", base, "--", "frontend").splitlines())
    previous = set()
    for path in git("ls-tree", "-r", "--name-only", base, "frontend").splitlines():
        if path.endswith(".html"):
            previous.update(Page(path[9:], git("show", base + ":" + path)).urls)
    for page in pages.values():
        for dest, query, _ in page.urls:
            if Path(dest).suffix in {".js", ".css", ".png", ".jpg", ".jpeg", ".svg", ".woff2", ".webp"}:
                if "frontend/" + dest in changed and (dest, query, "") in previous:
                    raise ValueError(f"{page.path}: change the URL for modified asset {dest}?{query}")


if __name__ == "__main__":
    pages = {p.relative_to(ROOT).as_posix(): Page(p.relative_to(ROOT).as_posix(), p.read_text(encoding="utf8"))
             for p in ROOT.rglob("*.html")}
    validate(pages)
    base = os.getenv("BASE_SHA")
    if base and base != "0" * 40:
        check_cache(base, pages)
    print(f"Checked {len(pages)} pages and {sum(len(p.urls) for p in pages.values())} references")
