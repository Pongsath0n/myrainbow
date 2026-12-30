"""Render one client-side story, with no response or widget callbacks."""
from html import escape
import json
from pathlib import Path
import re
from string import Template

import streamlit as st

ROOT = Path(__file__).resolve().parent
FRONTEND = ROOT / "frontend"
SCENES = [
    ("stars", "Two distant stars above the clouds"),
    ("caps", "Two graduation caps above winding paths of gold"),
    ("stars", "Two stars drawing closer"),
    ("rainbow", "A pastel rainbow over the mountain lake"),
    ("cafe", "An empty table by a sunny café window"),
    ("table", "Iced matcha and iced coffee on a wooden table"),
    ("book", "A rainbow between the 2026 and 2027 pages of an open book"),
]


def paragraphs(lines):
    return "\n".join(f"<p>{escape(line)}</p>" for line in lines)


def chapter(number, content, illustration):
    image, description = illustration
    theme = "warm" if number >= 5 else "midnight"
    caption = {
        2: "<figcaption><span>Rung · Bachelor's Degree</span><span>Ong · Master's Degree</span></figcaption>",
        6: "<figcaption><span>Your Matcha — Rung</span><span>My Coffee — Ong</span></figcaption>",
    }.get(number, "")
    layers = {
        "stars": '<i class="star left"></i><i class="star right"></i><i class="thread"></i>',
        "caps": '<i class="path left"></i><i class="path right"></i>',
        "table": '<i class="glass matcha"></i><i class="glass coffee"></i><i class="glow">♡</i>',
    }.get(image, "")
    return f"""
    <section id="chapter-{number}" class="chapter {theme} {image}" tabindex="-1">
      <figure>
        <div class="painting">
          <img loading="lazy" src="app/static/illustrations/{image}.webp" alt="{description}">
          <div aria-hidden="true">{layers}</div>
        </div>
        {caption}
      </figure>
      <div class="prose">
        <div class="eyebrow">Chapter {number:02}</div>
        <h2>{escape(content["title"])}</h2>
        <div lang="th">{paragraphs(content["paragraphs"])}</div>
        <p class="phrase">{escape(content["subtitle"])}</p>
        <button class="next" data-next aria-label="บทต่อไป"></button>
      </div>
    </section>"""


def read(name):
    return (FRONTEND / name).read_text(encoding="utf-8")


def render_story():
    content = json.loads(read("story.json"))
    chapters = content["chapters"]
    letter = content["letter"]
    markup = Template(read("index.html")).substitute(
        chapters="".join(
            chapter(i, item, art)
            for i, (item, art) in enumerate(zip(chapters[:-1], SCENES, strict=True), 1)
        ),
        letter_title=escape(chapters[-1]["title"]),
        letter_subtitle=escape(chapters[-1]["subtitle"]),
        salutation=escape(letter[0]),
        body=paragraphs(letter[1:-2]),
        greeting=escape(letter[-2]),
        signature=escape(letter[-1]),
        wish=paragraphs(content["wish"]),
        music="" if (ROOT / "static/audio/afterglow.mp3").is_file() else "hidden",
    )
    # Keep mai yamok with each repeated word without changing the approved text.
    return re.sub(
        r"(จริง|สั้น|ดี|เล็ก|ค่อย|ต่อ|มาก) ๆ",
        r'<span class="repeat">\g<0></span>',
        markup,
    )


st.set_page_config(page_title="The Rainbow of My 2026", layout="wide")
story = st.components.v2.component(
    "rainbow_story",
    html=render_story(),
    css=read("styles.css"),
    js=read("script.js"),
    isolate_styles=False,
)
story(key="rainbow")
