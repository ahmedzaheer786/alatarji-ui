#!/usr/bin/env python3
"""Fail if the <header> or <footer> of any page differs from its index.html.

Each language folder (the root for Arabic, en/ for English) is checked
against its own index.html.

The language/currency switchers carry a hidden `redirect` input whose value is
the current page, so those values are masked before comparing.
"""
import difflib
import pathlib
import re
import sys

ROOT = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else ".")
LANG_DIRS = (".", "en")
REFERENCE = "index.html"
SECTIONS = ("header", "footer")
REDIRECT_INPUT = re.compile(r'(<input\b[^>]*\bname="redirect"[^>]*\bvalue=")[^"]*(")')


def extract(html, tag):
    match = re.search(r"<%s\b.*?</%s>" % (tag, tag), html, re.S | re.I)
    return REDIRECT_INPUT.sub(r"\1*\2", match.group(0)) if match else None


def check_folder(folder):
    """Return the number of mismatches between folder's pages and its index.html."""
    pages = sorted(folder.glob("*.html"))
    ref_name = str((folder / REFERENCE).relative_to(ROOT))
    reference = (folder / REFERENCE).read_text(encoding="utf-8")
    expected = {tag: extract(reference, tag) for tag in SECTIONS}
    failures = 0

    for tag in SECTIONS:
        if expected[tag] is None:
            print("::error file=%s::%s has no <%s>" % (ref_name, ref_name, tag))
            failures += 1

    for page in pages:
        if page.name == REFERENCE:
            continue
        name = str(page.relative_to(ROOT))
        html = page.read_text(encoding="utf-8")
        for tag in SECTIONS:
            if expected[tag] is None:
                continue
            actual = extract(html, tag)
            if actual is None:
                print("::error file=%s::<%s> is missing" % (name, tag))
                failures += 1
            elif actual != expected[tag]:
                print("::error file=%s::<%s> differs from %s" % (name, tag, ref_name))
                diff = difflib.unified_diff(
                    expected[tag].splitlines(), actual.splitlines(),
                    ref_name, name, lineterm="", n=1)
                print("\n".join(list(diff)[:40]))
                failures += 1

    if not failures:
        print("header and footer identical across %d pages (reference: %s)" % (len(pages) - 1, ref_name))
    return failures


def main():
    failures = sum(check_folder(ROOT / d) for d in LANG_DIRS)
    if failures:
        print("%d mismatch(es)" % failures)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
