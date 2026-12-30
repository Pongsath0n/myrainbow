"""Smoke tests for the actual Streamlit render, content and privacy boundaries."""
import json
from html import unescape
from pathlib import Path
import re
import unittest

from streamlit.testing.v1 import AppTest

ROOT = Path(__file__).resolve().parents[1]


class StoryTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.app = AppTest.from_file(str(ROOT / "app.py")).run(timeout=15)
        cls.story = cls.app.get("bidi_component")[0].proto
        cls.html = cls.story.html_content

    def test_story_order_and_text(self):
        self.assertFalse(self.app.exception)
        expected = ["opening", *(f"chapter-{n}" for n in range(1, 9)), "wish", "celebration"]
        self.assertEqual(re.findall(r'<section [^>]*id="([^"]+)"', self.html), expected)
        copy = json.loads((ROOT / "frontend/story.json").read_text(encoding="utf-8"))
        rendered = unescape(re.sub(r"<[^>]+>", "", self.html))
        self.assertNotIn(" ๆ", re.sub(r'<span class="repeat">[^<]+</span>', "", self.html))
        for chapter in copy["chapters"]:
            for text in [chapter["title"], chapter["subtitle"], *chapter.get("paragraphs", [])]:
                self.assertIn(text, rendered)
        for text in copy["letter"] + copy["wish"]:
            self.assertIn(text, rendered)

    def test_wish_only_advances(self):
        wish = self.html.split('id="wish"')[1].split("</section>")[0]
        self.assertEqual(wish.count("<button"), 1)
        self.assertIn("data-next>ไปสู่บทต่อไป</button>", wish)
        self.assertNotRegex(self.html, r"<(form|input|textarea|select|iframe)\b")
        self.assertNotRegex(self.story.js_content, r"localStorage|sessionStorage|\.cookie|fetch\(|"
                            r"sendBeacon|setStateValue|setTriggerValue|XMLHttpRequest|WebSocket")

    def test_local_media(self):
        markup = self.html + self.story.css_content
        self.assertNotRegex(markup, r"https?://")
        self.assertIn("autoplay", self.html)
        self.assertIn("pointerdown", self.story.js_content)
        files = set(re.findall(r'app/(static/[^"]+)', markup))
        self.assertIn("static/audio/afterglow.mp3", files)
        for file in files:
            self.assertGreater((ROOT / file).stat().st_size, 0, file)
