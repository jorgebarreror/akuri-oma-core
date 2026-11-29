import re

import yaml


def parse_frontmatter(text):
    """Return (frontmatter dict, body). ({}, text) when absent or invalid."""
    if not isinstance(text, str) or not text.startswith("---"):
        return {}, text
    lines = text.splitlines()
    if not lines or lines[0].strip() != "---":
        return {}, text
    end = None
    for i in range(1, len(lines)):
        if lines[i].strip() == "---":
            end = i
            break
    if end is None:
        return {}, text
    try:
        data = yaml.safe_load("\n".join(lines[1:end]))
    except yaml.YAMLError:
        return {}, text
    if not isinstance(data, dict):
        return {}, text
    return data, "\n".join(lines[end + 1:])


def load_story(path):
    try:
        with open(path, encoding="utf-8") as fh:
            text = fh.read()
    except OSError:
        return {}, ""
    return parse_frontmatter(text)


class Result:
    def __init__(self):
        self.fails = []

    @property
    def ok(self):
        return not self.fails

    def add(self, code, msg):
        self.fails.append("{}: {}".format(code, msg))

    def render(self, name):
        if self.ok:
            print("PASS {}".format(name))
            return 0
        print("FAIL {}".format(name))
        for fail in self.fails:
            print("  {}".format(fail))
        return 1


_SECTION_RE = re.compile(r"^#{2,3}\s+SECTION\s+(\d{2}-[A-Z0-9-]+)")


def section_headers(md_text):
    headers = []
    if not isinstance(md_text, str):
        return headers
    for line in md_text.splitlines():
        match = _SECTION_RE.match(line)
        if match:
            headers.append(match.group(1))
    return headers


_PATH_RE = re.compile(r"[\w/.-]+\.(ts|tsx|js|jsx|py|prisma|sql|html|scss|css)")


def has_path_like(s):
    if not isinstance(s, str):
        return False
    if _PATH_RE.search(s):
        return True
    if "src/" in s:
        return True
    if "```" in s:
        return True
    return False
