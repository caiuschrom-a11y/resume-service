"""Convert an intake JSON to an apply/-compatible profile.yaml.

Stub for v1. The apply/ pipeline currently uses a hardcoded profile for one
candidate (Jeremy John in Chicago). To support per-customer fulfillment we
need to make profile.yaml + resume.md path-injectable. This script lays
out the conversion logic in advance so the refactor has a clear target.

DO NOT run this against apply/ yet — multi-tenant support is not wired in
the pipeline. It's here as the spec for the v1 work.
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path


def intake_to_profile(intake: dict) -> dict:
    """Map intake JSON → apply-compatible profile dict."""
    titles = [t.strip() for t in intake.get("target_titles", "").split(",") if t.strip()]
    locations = [l.strip() for l in intake.get("target_locations", "").split(",") if l.strip()]

    return {
        "candidate": {
            "name": intake.get("full_name"),
            "email_form": intake.get("email"),
            "email_resume": intake.get("email"),
            "phone": intake.get("phone", ""),
        },
        "targets": {
            "titles": titles,
            "locations": locations,
            "min_salary": int(intake.get("min_salary", 0)),
            "remote_ok": bool(intake.get("remote_ok", False)),
        },
        "preferred_states_when_restricted": [
            # Default order — can be customized per-customer based on legal residence
            "Illinois", "Texas", "Florida", "Ohio", "Georgia",
        ],
        "notes": intake.get("notes", ""),
    }


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("intake_json", type=Path)
    ap.add_argument("--out", type=Path, help="Where to write profile.yaml")
    args = ap.parse_args()

    intake = json.loads(args.intake_json.read_text(encoding="utf-8"))
    profile = intake_to_profile(intake)

    try:
        import yaml
    except ImportError:
        print("PyYAML not installed; printing JSON instead", file=sys.stderr)
        print(json.dumps(profile, indent=2))
        return 0

    out = args.out or args.intake_json.with_suffix(".profile.yaml")
    out.write_text(yaml.safe_dump(profile, sort_keys=False), encoding="utf-8")
    print(f"wrote {out}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
