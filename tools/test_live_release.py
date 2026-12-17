import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from live_release import problems, propose

SET = {"funground": "a" * 40, "web": "b" * 40, "site": "c" * 40, "run": "d" * 40}
LIVE = {"release": "live-2026-12-20"} | SET
RUNNER = {"commits": {"run": {"commit": "d" * 40}}}


class LiveRelease(unittest.TestCase):
    def test_a_set_that_passed_may_go_live(self):
        self.assertEqual(problems(LIVE, [SET], RUNNER), [])

    def test_an_older_set_that_passed_may_go_live_again(self):
        self.assertEqual(problems(LIVE, [SET, SET | {"funground": "e" * 40}], RUNNER), [])

    def test_commits_that_passed_only_in_different_sets_may_not(self):
        passed = [SET | {"web": "e" * 40}, SET | {"site": "e" * 40}]
        self.assertIn("has not passed", " ".join(problems(LIVE, passed, RUNNER)))

    def test_the_runner_goes_first(self):
        for runner in ({}, {"commits": {"run": {"commit": "e" * 40}}}):
            self.assertIn("release funground-run.github.io first", " ".join(problems(LIVE, [SET], runner)))

    def test_branches_and_bad_names_are_refused(self):
        live = LIVE | {"funground": "main", "release": "today"}
        found = " ".join(problems(live, [live], RUNNER))
        self.assertIn("full commit", found)
        self.assertIn("release name", found)

    def test_a_missing_part_is_refused(self):
        self.assertEqual(len(problems({"release": "live-2026-12-20"}, [SET], RUNNER)), 1)

    def test_propose_takes_the_last_set(self):
        newest = SET | {"site": "e" * 40, "check": "address"}
        self.assertEqual(propose("live-2026-12-20", [SET, newest]), LIVE | {"site": "e" * 40})


if __name__ == "__main__":
    unittest.main()
