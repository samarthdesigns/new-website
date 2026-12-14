#!/usr/bin/env python3
"""Sync structured CMS JSON files (content/home.json, content/resume.json) into static HTML.

Idempotent: when JSON matches the HTML, leaves the HTML files untouched so formatting
and unrelated markup never churn. Run in CI before .github/seo/build.py.
"""
import html as htmllib
import json
import pathlib
import re
from bs4 import BeautifulSoup

ROOT = pathlib.Path(__file__).resolve().parents[2]


def sync_home():
    p_json = ROOT / "content" / "home.json"
    p_html = ROOT / "index.html"
    if not p_json.exists() or not p_html.exists():
        return False

    data = json.loads(p_json.read_text("utf-8"))
    raw = p_html.read_text("utf-8")
    soup = BeautifulSoup(raw, "html.parser")
    changed = False

    def set_text(el, val):
        nonlocal changed
        if el is not None and el.get_text() != val:
            el.string = val
            changed = True

    # Wall of Portfolios hover note
    set_text(soup.select_one(".wop-badge__copy > span"), data.get("wopNote", ""))

    # Featured Work cards (update text, hrefs, AI tag, chips in place)
    works = soup.select("#works article.work")
    for idx, item in enumerate(data.get("featuredWork", [])):
        if idx >= len(works):
            break
        art = works[idx]
        href = item["href"]
        if art.get("data-href") != href:
            art["data-href"] = href
            changed = True
        for sel in (".work__title a", ".work__open", ".work__media"):
            link = art.select_one(sel)
            if link and link.get("href") != href:
                link["href"] = href
                changed = True
        h3 = art.select_one(".work__title")
        if h3:
            a = h3.find("a")
            set_text(a, item["title"])
            tag = h3.select_one(".ai-tag")
            want_ai = bool(item.get("aiAssisted"))
            if want_ai and not tag:
                h3.append(" ")
                sp = soup.new_tag("span", **{"class": "ai-tag"})
                sp.string = "AI-assisted"
                h3.append(sp)
                changed = True
            elif not want_ai and tag:
                tag.decompose()
                changed = True
        set_text(art.select_one(".work__intro p.muted"), item["summary"])
        set_text(art.select_one(".work__no"), item["no"])
        chips_box = art.select_one(".chips")
        if chips_box:
            cur_chips = [c.get_text() for c in chips_box.select(".chip")]
            if cur_chips != item.get("chips", []):
                chips_box.clear()
                for c in item.get("chips", []):
                    sp = soup.new_tag("span", **{"class": "chip"})
                    sp.string = c
                    chips_box.append(sp)
                changed = True

    # Fun Projects
    set_text(soup.select_one(".fun__lede"), data.get("funLede", ""))
    funs = soup.select(".fun__track article.wcard")
    for idx, item in enumerate(data.get("funProjects", [])):
        if idx >= len(funs):
            break
        art = funs[idx]
        href = item["href"]
        if art.get("data-href") != href:
            art["data-href"] = href
            changed = True
        for sel in (".wcard__frame", ".wcard__t a", ".wcard__open"):
            link = art.select_one(sel)
            if link and link.get("href") != href:
                link["href"] = href
                changed = True
        h3 = art.select_one(".wcard__t")
        if h3:
            a = h3.find("a")
            set_text(a, item["title"])
            tag = h3.select_one(".ai-tag")
            want_ai = bool(item.get("aiAssisted"))
            if want_ai and not tag:
                h3.append(" ")
                sp = soup.new_tag("span", **{"class": "ai-tag"})
                sp.string = "AI-assisted"
                h3.append(sp)
                changed = True
            elif not want_ai and tag:
                tag.decompose()
                changed = True
        set_text(art.select_one(".wcard__d"), item["summary"])

    # About paragraphs
    about_el = soup.select_one(".about__body")
    if about_el:
        cur_paras = [
            p.strip()
            for p in about_el.decode_contents().replace("<br>", "<br/>").split("<br/><br/>")
            if p.strip()
        ]
        new_paras = [p.strip() for p in data.get("aboutParagraphs", []) if p.strip()]
        if cur_paras != new_paras:
            about_el.clear()
            for i, para in enumerate(new_paras):
                if i:
                    about_el.append(soup.new_tag("br"))
                    about_el.append(soup.new_tag("br"))
                about_el.append(para)
            changed = True

    # Stats
    awards = soup.select(".awards__row .award")
    for idx, st in enumerate(data.get("stats", [])):
        if idx >= len(awards):
            break
        set_text(awards[idx].select_one(".award__v"), st["value"])
        set_text(awards[idx].select_one(".award__l"), st["label"])

    # Contact & footer
    set_text(soup.select_one("#contact h2.display"), data.get("contactHeadline", ""))
    set_text(soup.select_one(".footer__note"), data.get("footerNote", ""))

    if changed:
        p_html.write_text(str(soup), encoding="utf-8")
    return changed


def sync_resume():
    p_json = ROOT / "content" / "resume.json"
    p_html = ROOT / "resume.html"
    if not p_json.exists() or not p_html.exists():
        return False

    data = json.loads(p_json.read_text("utf-8"))
    raw = p_html.read_text("utf-8")
    soup = BeautifulSoup(raw, "html.parser")
    changed = False

    def set_text(el, val):
        nonlocal changed
        if el is not None and el.get_text() != val:
            el.string = val
            changed = True

    set_text(soup.select_one(".rs-name"), data.get("name", ""))
    set_text(soup.select_one(".rs-role0"), data.get("role", ""))

    spans = soup.select(".rs-contact > span:not(.rs-dot)")
    if len(spans) >= 3:
        set_text(spans[0], data.get("location", ""))
        tel_a = spans[1].find("a")
        if tel_a:
            set_text(tel_a, data.get("phone", ""))
            digits = re.sub(r"[^0-9+]", "", data.get("phone", ""))
            href = f"tel:+1{digits}" if len(digits) == 10 else f"tel:{digits}"
            if tel_a.get("href") != href:
                tel_a["href"] = href
                changed = True
        mail_a = spans[2].find("a")
        if mail_a:
            email = data.get("email", "")
            set_text(mail_a, email)
            if mail_a.get("href") != f"mailto:{email}":
                mail_a["href"] = f"mailto:{email}"
                changed = True

    set_text(soup.select_one(".rs-summary"), data.get("summary", ""))

    # Experience list (rebuild only if content differs)
    exp_body = soup.select(".rs-sec .rs-body")[1] if len(soup.select(".rs-sec .rs-body")) > 1 else None
    if exp_body:
        cur_exp = []
        for r in exp_body.select(".rs-role"):
            h3 = r.select_one(".rs-role__t")
            org_s = h3.select_one(".rs-role__org")
            cur_exp.append({
                "role": h3.contents[0].strip(),
                "org": org_s.get_text().lstrip(", ").strip(),
                "dates": r.select_one(".rs-role__d").get_text(),
                "meta": r.select_one(".rs-role__m").get_text().strip(),
                "bullets": [li.get_text() for li in r.select(".rs-list li")],
            })
        if cur_exp != data.get("experience", []):
            exp_body.clear()
            for item in data.get("experience", []):
                art = soup.new_tag("article", **{"class": "rs-role", "data-reveal": ""})
                hdr = soup.new_tag("header", **{"class": "rs-role__h"})
                h3 = soup.new_tag("h3", **{"class": "rs-role__t"})
                h3.append(item["role"])
                org_s = soup.new_tag("span", **{"class": "rs-role__org"})
                org_s.string = f", {item['org']}"
                h3.append(org_s)
                d_s = soup.new_tag("span", **{"class": "rs-role__d"})
                d_s.string = item["dates"]
                hdr.append(h3)
                hdr.append(d_s)
                art.append(hdr)
                meta_p = soup.new_tag("p", **{"class": "rs-role__m"})
                parts = [x.strip() for x in item.get("meta", "").split("·")]
                for pi, part in enumerate(parts):
                    if pi:
                        dot = soup.new_tag("span", **{"class": "rs-dot", "aria-hidden": "true"})
                        dot.string = "·"
                        meta_p.append(" ")
                        meta_p.append(dot)
                        meta_p.append(" ")
                    meta_p.append(part)
                art.append(meta_p)
                ul = soup.new_tag("ul", **{"class": "rs-list"})
                for b in item.get("bullets", []):
                    li = soup.new_tag("li")
                    li.string = b
                    ul.append(li)
                art.append(ul)
                exp_body.append(art)
            changed = True

    edu_ul = soup.select_one(".rs-edu")
    if edu_ul:
        cur_edu = [li.get_text() for li in edu_ul.select("li")]
        if cur_edu != data.get("education", []):
            edu_ul.clear()
            for e in data.get("education", []):
                li = soup.new_tag("li")
                li.string = e
                edu_ul.append(li)
            changed = True

    sk_box = soup.select_one(".rs-skills")
    if sk_box:
        cur_sk = [{"category": s.select_one(".rs-skill__h").get_text(), "items": s.select_one("p").get_text()} for s in sk_box.select(".rs-skill")]
        if cur_sk != data.get("skills", []):
            sk_box.clear()
            for s in data.get("skills", []):
                div = soup.new_tag("div", **{"class": "rs-skill"})
                h3 = soup.new_tag("h3", **{"class": "rs-skill__h"})
                h3.string = s["category"]
                p = soup.new_tag("p")
                p.string = s["items"]
                div.append(h3)
                div.append(p)
                sk_box.append(div)
            changed = True

    if changed:
        p_html.write_text(str(soup), encoding="utf-8")
    return changed


def main():
    ch = []
    if sync_home():
        ch.append("index.html")
    if sync_resume():
        ch.append("resume.html")
    print("cms build:", ", ".join(ch) if ch else "nothing changed")


if __name__ == "__main__":
    main()
