"""Calculate replica targets from the accompanying KEDA example. No cluster access."""

import json
import math
from pathlib import Path

SPEC = json.loads(Path(__file__).with_name("scaledobject.json").read_text())["spec"]
CRON = next(trigger for trigger in SPEC["triggers"] if trigger["type"] == "cron")
CPU = next(trigger for trigger in SPEC["triggers"] if trigger["type"] == "cpu")


def target_replicas(current, cpu_percent, scheduled):
    """Use healthy CPU measurements, before HPA waiting periods and rate limits."""
    if type(current) is not int or current < 1:
        raise ValueError("Current replicas must be a positive integer.")
    if not math.isfinite(cpu_percent) or cpu_percent < 0:
        raise ValueError("CPU usage must be a finite, non-negative percentage.")
    cpu_target = math.ceil(current * cpu_percent / float(CPU["metadata"]["value"]))
    floor = int(CRON["metadata"]["desiredReplicas"]) if scheduled else SPEC["minReplicaCount"]
    return min(SPEC["maxReplicaCount"], max(SPEC["minReplicaCount"], floor, cpu_target))


if __name__ == "__main__":
    for label, current, cpu, scheduled in [
        ("Before the window, quiet", 2, 30, False),
        ("During the window, quiet", 2, 30, True),
        ("During the window, busy", 6, 90, True),
        ("After the window, still busy", 6, 90, False),
        ("After the window, quiet", 6, 10, False),
    ]:
        print(f"{label}: {target_replicas(current, cpu, scheduled)} replicas")
