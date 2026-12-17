"""live.json: the versions the live site is built from. Standard library only.

    python tools/live_release.py propose <release name> --passed passed.jsonl
        writes live.json with the last set that passed on the test site
    python tools/live_release.py check --passed passed.jsonl --runner version.json
        stops with an error unless live.json is a set that passed on the test site and the live runner
        (funground-run.github.io, whose version.json this is) already shows its `run`

passed.jsonl is on the branch `passed` of funground-hq-test/funground-hq-test.github.io.
"""
import argparse
import json
import re
from pathlib import Path

LIVE = Path(__file__).parent.parent / "live.json"
PARTS = ("funground", "web", "site", "run")
NAME = re.compile(r"live-\d{4}-\d\d-\d\d(-\d+)?")       # live-2026-12-20, or live-2026-12-20-2 for the second that day


def read_passed(path: Path) -> list[dict]:
    return [json.loads(line) for line in path.read_text(encoding="utf-8").splitlines() if line.strip()]


def propose(name: str, passed: list[dict]) -> dict:
    if not passed:
        raise SystemExit("No set has passed on the test site yet")
    return {"release": name} | {part: passed[-1][part] for part in PARTS}


def problems(live: dict, passed: list[dict], runner: dict) -> list[str]:
    found = []
    if set(live) != {"release", *PARTS}:
        return [f"live.json must have exactly: release, {', '.join(PARTS)}"]
    if not NAME.fullmatch(live["release"]):
        found.append(f"the release name is {live['release']!r}; write it as live-2026-12-20")
    for part in PARTS:
        if not re.fullmatch(r"[0-9a-f]{40}", live[part]):
            found.append(f"{part} is {live[part]!r}; write the full commit (40 characters)")
    if not any(all(entry[part] == live[part] for part in PARTS) for entry in passed):
        found.append("this set of four commits has not passed on the test site")
    shown = runner.get("commits", {}).get("run", {}).get("commit")
    if shown != live["run"]:
        found.append(f"the live runner shows {shown}, not {live['run']}: release funground-run.github.io first, then run this again")
    return found


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    commands = parser.add_subparsers(dest="command", required=True)
    new = commands.add_parser("propose")
    new.add_argument("name")
    check = commands.add_parser("check")
    check.add_argument("--runner", type=Path, required=True)
    for command in (new, check):
        command.add_argument("--passed", type=Path, required=True)
    args = parser.parse_args()
    passed_sets = read_passed(args.passed)
    if args.command == "propose":
        LIVE.write_text(json.dumps(propose(args.name, passed_sets), indent=2) + "\n", encoding="utf-8", newline="\n")
        print(LIVE.read_text(encoding="utf-8"))
    else:
        listed = json.loads(LIVE.read_text(encoding="utf-8"))
        if found := problems(listed, passed_sets, json.loads(args.runner.read_text(encoding="utf-8"))):
            raise SystemExit("live.json cannot go live:\n- " + "\n- ".join(found))
        print(f"{listed['release']} passed on the test site, and the live runner shows its version")
