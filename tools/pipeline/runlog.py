#!/usr/bin/env python3
"""Cost log for one weekly issue (agent process, step 1).

Every agent step appends one line to issues/<week>/run-log.json, so cost can be measured, not guessed.
  python3 tools/pipeline/runlog.py add issues/<week> --role author --tier L --model claude-opus-5-6 \
      --tokens-in 52000 --tokens-out 14000 --minutes 18 --note "8 stories"
  python3 tools/pipeline/runlog.py summary issues/<week>
Tokens are optional: take them from the session's usage line when the harness shows one.
Tiers: S small, M middle, L strong (see docs/agent-process.md).
"""
import argparse, datetime as dt, json, os, sys

def path(d):
    return os.path.join(d, "run-log.json")

def load(d):
    try:
        return json.load(open(path(d)))
    except FileNotFoundError:
        return []

def main():
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest="cmd", required=True)
    a = sub.add_parser("add")
    a.add_argument("dir")
    a.add_argument("--role", required=True)
    a.add_argument("--tier", required=True, choices=["S", "M", "L"])
    a.add_argument("--model", default="")
    a.add_argument("--tokens-in", type=int, default=0)
    a.add_argument("--tokens-out", type=int, default=0)
    a.add_argument("--minutes", type=float, default=0)
    a.add_argument("--note", default="")
    s = sub.add_parser("summary")
    s.add_argument("dir")
    n = ap.parse_args()
    log = load(n.dir)
    if n.cmd == "add":
        log.append({"at": dt.datetime.now(dt.timezone.utc).isoformat(timespec="seconds"), "role": n.role, "tier": n.tier,
                    "model": n.model, "tokens_in": n.tokens_in, "tokens_out": n.tokens_out, "minutes": n.minutes, "note": n.note})
        os.makedirs(n.dir, exist_ok=True)
        json.dump(log, open(path(n.dir), "w"), indent=1, ensure_ascii=False)
        print("logged", n.role, n.tier)
        return
    by = {}
    for r in log:
        t = by.setdefault((r["role"], r["tier"]), [0, 0, 0.0, 0])
        t[0] += r["tokens_in"]; t[1] += r["tokens_out"]; t[2] += r["minutes"]; t[3] += 1
    print(f"{'role':<14}{'tier':<5}{'runs':>5}{'tok in':>10}{'tok out':>10}{'min':>7}")
    for (role, tier), (i, o, m, c) in sorted(by.items()):
        print(f"{role:<14}{tier:<5}{c:>5}{i:>10}{o:>10}{m:>7.1f}")
    for tier in "SML":
        i = sum(v[0] for (r, t), v in by.items() if t == tier); o = sum(v[1] for (r, t), v in by.items() if t == tier)
        print(f"tier {tier}: in {i}, out {o}")

if __name__ == "__main__":
    main()
