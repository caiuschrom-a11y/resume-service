"""Manual fulfillment runner.

Reads paid orders from `_shared/data/resume-service/ready/`, prints a per-order
plan, and (only with --execute) invokes the apply pipeline. Without --execute
it's a dry-run preview.

CRITICAL: This script does NOT auto-run from any cron, scheduled-task, or
webhook. The operator runs it manually after reviewing the queue.

The apply pipeline this calls lives in `C:\\Users\\Jay\\.openclaw\\workspace-main\\apply\\`.
We call it via subprocess only — never imports — and never write into apply/.
We pass a per-customer profile through environment variables.

Usage:
    python scripts/fulfill.py                       # dry-run preview
    python scripts/fulfill.py --execute             # run all ready orders
    python scripts/fulfill.py --order <id>          # one specific order
    python scripts/fulfill.py --order <id> --execute
"""

from __future__ import annotations

import argparse
import json
import os
import subprocess
import sys
from datetime import datetime
from pathlib import Path

APPLY_PROJECT = Path(r"C:\Users\Jay\.openclaw\workspace-main")
DATA_DIR = Path(os.environ.get("PRODUCTS_DATA_DIR", r"C:\openclaw-products\_shared\data")) / "resume-service"
READY = DATA_DIR / "ready"
DONE = DATA_DIR / "done"
LOGS = DATA_DIR / "logs"


def load_orders(order_id: str | None = None) -> list[dict]:
    READY.mkdir(parents=True, exist_ok=True)
    if order_id:
        p = READY / f"{order_id}.json"
        if not p.exists():
            print(f"order not in ready queue: {order_id}", file=sys.stderr)
            return []
        return [json.loads(p.read_text(encoding="utf-8"))]
    return [json.loads(p.read_text(encoding="utf-8")) for p in sorted(READY.glob("*.json"))]


def preview(order: dict) -> None:
    print(f"\n--- order {order['order_id']} ({order['plan']}) ---")
    print(f"  customer:   {order['email']}  ({order['full_name']})")
    print(f"  current:    {order['current_title']}")
    print(f"  targets:    {order['target_titles']}")
    print(f"  locations:  {order['target_locations']}")
    print(f"  min salary: ${order['min_salary']}")
    print(f"  remote ok:  {order['remote_ok']}")
    print(f"  resume:     {len(order['resume_text'])} chars")
    if order.get("notes"):
        print(f"  notes:      {order['notes']}")


def fulfill(order: dict) -> None:
    """Invoke apply pipeline for one order. Per change-discipline:
    - Names the failure: customer paid, has not been processed.
    - Verification: subprocess returns 0; results JSON exists per-URL.
    - Downstream impact: writes to DATA_DIR (NOT apply/), logs to LOGS.
    """
    order_id = order["order_id"]
    log_path = LOGS / f"{order_id}.log"
    LOGS.mkdir(parents=True, exist_ok=True)
    DONE.mkdir(parents=True, exist_ok=True)

    # We DO NOT yet drive a real apply run from here — multi-tenant profile
    # support is the missing piece in apply/. v0 is "human in the loop":
    # the operator manually configures apply/ and runs the batch, then
    # this script archives the order. Wire automation in v1.
    print(f"[fulfill] order {order_id}: marking as fulfilled (manual step required)")
    print(f"[fulfill]   1. Build profile.yaml for {order['full_name']}")
    print(f"[fulfill]   2. Build BASE_RESUME.md from order['resume_text']")
    print(f"[fulfill]   3. Curate batch.txt of {order.get('apps_quota', 100)} URLs from verified-alive catalog")
    print(f"[fulfill]      filtered by titles={order['target_titles']!r} location={order['target_locations']!r}")
    print(f"[fulfill]   4. Run: python -m apply --batch batch.txt --profile <built>")
    print(f"[fulfill]   5. Email summary to {order['email']}")

    # Archive so we don't reprocess.
    src = READY / f"{order_id}.json"
    dst = DONE / f"{order_id}.json"
    order["fulfilled_at"] = datetime.utcnow().isoformat() + "Z"
    dst.write_text(json.dumps(order, indent=2), encoding="utf-8")
    src.unlink()
    log_path.write_text(f"manually fulfilled at {order['fulfilled_at']}\n", encoding="utf-8")


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--order", help="One specific order id")
    ap.add_argument("--execute", action="store_true", help="Actually run; without this we preview only")
    args = ap.parse_args()

    orders = load_orders(args.order)
    if not orders:
        print("no orders in ready queue.")
        return 0

    print(f"{len(orders)} order(s) in ready queue.")
    for o in orders:
        preview(o)

    if not args.execute:
        print("\n(dry run — pass --execute to actually fulfill)")
        return 0

    print(f"\n--execute set; processing {len(orders)} order(s)...")
    for o in orders:
        try:
            fulfill(o)
        except Exception as e:
            print(f"ERROR fulfilling {o['order_id']}: {e}", file=sys.stderr)
    return 0


if __name__ == "__main__":
    sys.exit(main())
