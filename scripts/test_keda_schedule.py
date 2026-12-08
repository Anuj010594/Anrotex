import importlib.util
import subprocess
import sys
import unittest
from pathlib import Path
from zoneinfo import ZoneInfo
from datetime import datetime

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "src/content/examples/keda-schedule/replica_targets.py"
spec = importlib.util.spec_from_file_location("replica_targets", SOURCE)
example = importlib.util.module_from_spec(spec)
spec.loader.exec_module(example)


class ScheduleExampleTests(unittest.TestCase):
    def test_published_calculations(self):
        result = subprocess.run([sys.executable, "-B", str(SOURCE)], capture_output=True, text=True, check=True)
        expected = "\n".join([
            "Before the window, quiet: 2 replicas",
            "During the window, quiet: 6 replicas",
            "During the window, busy: 9 replicas",
            "After the window, still busy: 9 replicas",
            "After the window, quiet: 2 replicas",
        ])
        self.assertEqual(result.stdout.strip(), expected)
        article = (ROOT / "src/pages/blog/ScheduledPredictiveAutoscaling.tsx").read_text()
        self.assertIn("const replicaOutput = `" + expected + "`;", article)

    def test_peak_floor_does_not_cap_cpu_scaling(self):
        self.assertEqual(example.target_replicas(6, 90, True), 9)
        self.assertEqual(example.target_replicas(6, 90, False), 9)
        self.assertEqual(example.target_replicas(6, 300, True), 12)

    def test_floor_and_maximum_bounds(self):
        for current in [1, 2, 6, 12]:
            self.assertEqual(example.target_replicas(current, 0, False), 2)
            self.assertEqual(example.target_replicas(current, 0, True), 6)
            self.assertLessEqual(example.target_replicas(current, 1000, True), 12)

    def test_invalid_measurements_are_not_quiet_traffic(self):
        for cpu in [-1, float("nan"), float("inf")]:
            with self.assertRaises(ValueError):
                example.target_replicas(2, cpu, False)
        for current in [0, -1, 1.5, True]:
            with self.assertRaises(ValueError):
                example.target_replicas(current, 10, False)

    def test_manifest_has_bounded_combined_scaling(self):
        settings = example.SPEC
        self.assertEqual(settings["scaleTargetRef"]["name"], "checkout")
        self.assertEqual({t["type"] for t in settings["triggers"]}, {"cron", "cpu"})
        self.assertLessEqual(settings["minReplicaCount"], int(example.CRON["metadata"]["desiredReplicas"]))
        self.assertLessEqual(int(example.CRON["metadata"]["desiredReplicas"]), settings["maxReplicaCount"])
        self.assertEqual(example.CPU["metricType"], "Utilization")
        self.assertGreater(float(example.CPU["metadata"]["value"]), 0)
        self.assertEqual(settings["advanced"]["horizontalPodAutoscalerConfig"]["behavior"]["scaleDown"]["stabilizationWindowSeconds"], 300)

    def test_schedule_uses_valid_timezone_and_distinct_weekday_boundaries(self):
        schedule = example.CRON["metadata"]
        self.assertEqual(schedule["start"], "45 8 * * 1-5")
        self.assertEqual(schedule["end"], "0 18 * * 1-5")
        zone = ZoneInfo(schedule["timezone"])
        self.assertNotEqual(datetime(2026, 1, 15, 9, tzinfo=zone).utcoffset(), datetime(2026, 7, 15, 9, tzinfo=zone).utcoffset())


if __name__ == "__main__":
    unittest.main()
