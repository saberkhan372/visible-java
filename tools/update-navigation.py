#!/usr/bin/env python3
"""Refresh static navigation. No browser JavaScript or site build is required.

Run with --check to detect drift without writing. Only public HTML entrypoints
and the four known lesson directories are scanned.
"""
from pathlib import Path
import argparse
import re

ROOT = Path(__file__).resolve().parents[1]
HOME = {"index.html"}
PROJECTS = {"projects.html", "pumpkins.html", "traffic-lights.html", "confetti.html", "temperatures.html"}
TEACHING = {"teaching.html", "library.html", "labs.html", "demos.html", "examples.html", "translate.html", "port.html", "traps.html", "loop-lab.html", "setup.html"}
WORKSHOP = {"workshop.html", "camp.html", "processing.html", "readiness.html", "about.html", "guide-1.html", "guide-2.html", "recap-1.html", "recap-2.html", "recap-3.html", "recap-4.html", "recap-5.html", "workshop-recap.html", *[f"session-{n}.html" for n in range(1, 6)]}


def page_paths():
    return sorted(p for p in ROOT.glob("*.html") if p.name not in {"slides-1.html", "slides-2.html", "slides-3.html", "slides-4.html", "slides-5.html"}) + sorted(p for n in range(1, 5) for p in (ROOT / f"unit{n}").glob("lesson-*.html"))


def header(path):
    name = path.name
    prefix = "" if path.parent == ROOT else "../"
    area = ("Home" if name in HOME else "Projects" if name in PROJECTS else "Teaching ideas" if name in TEACHING
            else "Workshop" if name in WORKSHOP else "AP course")

    def link(target, label, current=False, cls=""):
        attrs = f' class="{cls}"' if cls else ""
        if current:
            attrs += ' aria-current="page"' if target == name else ' aria-current="true"'
        return f'<a href="{prefix}{target}"{attrs}>{label}</a>'

    primary = "\n      ".join(link(target, label, label == area) for target, label in
                              [("projects.html", "Projects"), ("teaching.html", "Teaching ideas"), ("workshop.html", "Workshop"), ("course.html", "AP course")])
    if area == "Projects":
        secondary = [("projects.html", "All projects"), ("pumpkins.html", "Pumpkin scenes"), ("traffic-lights.html", "Traffic lights"), ("confetti.html", "Confetti"), ("temperatures.html", "Temperature pictures"), ("projects.html#access", "What you need")]
    elif area == "Teaching ideas":
        secondary = [("teaching.html", "Teaching moves"), ("library.html", "Tools by question"), ("setup.html", "Java setup"), ("teaching.html#contribute", "Share what happened")]
    elif area == "Workshop":
        secondary = [("workshop.html", "2026 workshop"), ("workshop.html#sessions", "Sessions"), ("workshop-recap.html", "Workshop recap")]
        if name.startswith("session-"):
            secondary += [(name, f"Session {name[8]}"), (name + "#on-your-own", "On your own")]
        else:
            secondary += [("workshop.html#recaps", "Recaps"), ("workshop.html#your-way", "On your own")]
        secondary += [("about.html", "About")]
    elif area == "AP course":
        secondary = [("course.html", "Course home"), ("ap-connections.html", "AP connections"), ("path.html", "Unit map"), ("calendar.html", "Pacing calendar"), ("frq.html", "Free response")]
    else:
        secondary = []
    context = "\n      ".join(link(target, label, target == name) for target, label in secondary)
    if area == "Workshop":
        join = link("camp.html#interest", 'Join the interest list <span aria-hidden="true">↗</span>', name == "camp.html", "nav-join")
    elif area in {"Home", "Projects", "Teaching ideas"}:
        join = link("teaching.html#contribute", 'Share what happened <span aria-hidden="true">→</span>', False, "nav-join")
    else:
        join = ""
    join_line = "\n    " + join if join else ""
    section = f'''
<nav class="section-nav" aria-label="{area} navigation">
  <div class="wrap">
      {context}
  </div>
</nav>''' if secondary else ""
    return f'''<header class="masthead">
  <div class="wrap">
    <a class="logo" href="{prefix}index.html">Visible Java<span class="logo-sub">A CC Fest learning studio</span></a>
    <nav aria-label="Primary navigation">
      {primary}
    </nav>{join_line}
  </div>
</header>{section}'''


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    changed = []
    for path in page_paths():
        old = path.read_text()
        new, count = re.subn(r'<header class="masthead">.*?</header>(?:\s*<nav class="section-nav".*?</nav>)?', lambda _: header(path), old, count=1, flags=re.S)
        if count != 1:
            raise SystemExit(f"Missing masthead: {path.relative_to(ROOT)}")
        if new != old:
            changed.append(str(path.relative_to(ROOT)))
            if not args.check:
                path.write_text(new)
    print(f"{len(page_paths())} pages; {len(changed)} {'out of date' if args.check else 'updated'}.")
    if args.check and changed:
        print("\n".join(changed))
        raise SystemExit(1)


if __name__ == "__main__":
    main()
