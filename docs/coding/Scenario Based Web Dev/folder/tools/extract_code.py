#!/usr/bin/env python3
"""Extract every code block marked with <!-- file: path --> from modules/*.md into code/."""
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
MODULES = ROOT / "modules"
OUT = ROOT / "code"

# <!-- file: folder/name.ext -->  followed by a fenced code block
PATTERN = re.compile(r"<!--\s*file:\s*(.+?)\s*-->\s*\n```[^\n]*\n(.*?)\n```", re.S)

seen = {}
count = 0

for md in sorted(MODULES.glob("*.md")):
    text = md.read_text(encoding="utf-8")
    for match in PATTERN.finditer(text):
        rel_path, body = match.group(1), match.group(2)
        if rel_path in seen:
            print(f"ERROR: duplicate target {rel_path} in {md.name} and {seen[rel_path]}")
            sys.exit(1)
        seen[rel_path] = md.name
        target = OUT / rel_path
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(body + "\n", encoding="utf-8")
        count += 1

print(f"Extracted {count} files into {OUT}")
