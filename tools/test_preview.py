"""The preview pages (site_src/preview/) are kept only in builds that may show drafts.

Run:  python3 -m unittest tools/test_preview.py
"""
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from assemble import PREVIEW, SITE_SRC, edit_sources, keeps_preview

LIVE = "funground-hq/funground-hq.github.io"


class Preview(unittest.TestCase):
    def test_a_release_of_the_real_site_leaves_them_out(self):
        self.assertFalse(keeps_preview({"GITHUB_REPOSITORY": LIVE, "GITHUB_EVENT_NAME": "push"}))
        self.assertFalse(keeps_preview({"GITHUB_REPOSITORY": LIVE, "GITHUB_EVENT_NAME": "workflow_dispatch"}))

    def test_a_build_that_says_nothing_leaves_them_out(self):
        self.assertFalse(keeps_preview({}))
        self.assertFalse(keeps_preview({"FUNGROUND_PREVIEW": "0"}))

    def test_another_repository_with_a_similar_name_leaves_them_out(self):
        self.assertFalse(keeps_preview({"GITHUB_REPOSITORY": "funground-hq-tester/site", "GITHUB_EVENT_NAME": "push"}))

    def test_the_test_site_keeps_them(self):
        for event in ("push", "schedule", "workflow_dispatch"):
            self.assertTrue(keeps_preview({"GITHUB_REPOSITORY": "funground-hq-test/funground-hq-test.github.io",
                                           "GITHUB_EVENT_NAME": event}))

    def test_a_pull_request_check_keeps_them(self):
        self.assertTrue(keeps_preview({"GITHUB_REPOSITORY": LIVE, "GITHUB_EVENT_NAME": "pull_request"}))

    def test_a_build_that_asks_keeps_them(self):
        self.assertTrue(keeps_preview({"FUNGROUND_PREVIEW": "1"}))

    def test_they_have_no_edit_button(self):
        funground = SITE_SRC.parent                      # any folder: this test reads only the site's own pages
        try:
            sources = edit_sources(funground, {})
        except Exception:                                # the gallery part needs a funground checkout: skip without one
            self.skipTest("no funground checkout")
        self.assertTrue(all(not page.startswith(PREVIEW + "/") for page in sources))

    def test_each_one_asks_not_to_be_listed(self):
        for page in SITE_SRC.rglob("*.md"):
            if page.relative_to(SITE_SRC).parts[0] == PREVIEW:
                text = page.read_text(encoding="utf-8")
                self.assertTrue(text.startswith("---\nrobots: noindex\n"), page)


if __name__ == "__main__":
    unittest.main()
