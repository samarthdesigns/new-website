#!/usr/bin/env python3
"""SEO + AI-agent build step for samarthnayyar.com.

Runs locally or in CI (see .github/workflows/layer-a-clean.yml). Idempotent:
running it twice on the same commit changes nothing.

It does four things:
  1. Rewrites the Person node in every public page's JSON-LD from PERSON below,
     so all pages describe the same entity (one @id, same sameAs links).
  2. Adds datePublished / dateModified to case-study Article nodes from git.
  3. Regenerates sitemap.xml from every indexable page, with git lastmod.
  4. Regenerates llms-full.txt: the readable text of every public page as
     Markdown, for AI agents that don't want to parse HTML.

llms.txt itself is hand-written and lives in the repo root.
Dates come from the last commit not made by github-actions[bot], so the bot's
own commits never move them (no commit loops).
"""
import json, re, subprocess, sys, datetime, pathlib
from bs4 import BeautifulSoup
import html2text

ROOT = pathlib.Path(__file__).resolve().parents[2]
SITE = "https://samarthnayyar.com"
CHECK = "--check" in sys.argv  # exit 1 if anything would change

PERSON = {
    "@type": "Person",
    "@id": f"{SITE}/#person",
    "name": "Samarth Nayyar",
    "givenName": "Samarth",
    "familyName": "Nayyar",
    "jobTitle": ["Product Designer", "Design Engineer"],
    "description": (
        "Product designer and design engineer with 7+ years across fintech, AI and "
        "enterprise products at Blink UX (Mphasis), Paytm and MakeMyTrip. Built Voyage, "
        "an AI-friendly design system used by 50+ designers, shipped chat payments to "
        "100M+ users, and built the demos behind $500M+ in enterprise deals."
    ),
    "url": f"{SITE}/",
    "email": "mailto:contact@samarthnayyar.com",
    "image": f"{SITE}/assets/img/samarth-about.webp",
    "address": {"@type": "PostalAddress", "addressLocality": "San Francisco",
                "addressRegion": "CA", "addressCountry": "US"},
    "worksFor": {"@type": "Organization", "name": "Blink UX", "url": "https://blinkux.com",
                 "parentOrganization": {"@type": "Organization", "name": "Mphasis",
                                        "url": "https://www.mphasis.com"}},
    "alumniOf": [
        {"@type": "CollegeOrUniversity", "name": "The University of Texas at Austin",
         "sameAs": "https://en.wikipedia.org/wiki/University_of_Texas_at_Austin"},
        {"@type": "CollegeOrUniversity", "name": "Vellore Institute of Technology",
         "sameAs": "https://en.wikipedia.org/wiki/Vellore_Institute_of_Technology"},
    ],
    "hasCredential": {"@type": "EducationalOccupationalCredential",
                      "credentialCategory": "degree",
                      "name": "M.S. Information Systems, UX specialization",
                      "recognizedBy": {"@type": "CollegeOrUniversity",
                                       "name": "The University of Texas at Austin"}},
    "hasOccupation": [
        {"@type": "Occupation", "name": "Product Designer",
         "occupationLocation": {"@type": "City", "name": "San Francisco"},
         "skills": "Product design, UX design, design systems, AI product design, "
                   "human-AI interaction, user research, prototyping, fintech UX"},
        {"@type": "Occupation", "name": "Design Engineer",
         "occupationLocation": {"@type": "City", "name": "San Francisco"},
         "skills": "React, HTML, CSS, Node.js, Storybook, Claude Code, Figma, Framer"},
    ],
    "knowsAbout": ["Product Design", "Design Engineering", "UX Design", "Design Systems",
                   "AI-native product design", "Human-AI interaction", "Interaction Design",
                   "Prototyping", "User Research", "Fintech UX", "Enterprise UX",
                   "Front-end Development", "Figma", "Claude Code", "React", "Storybook"],
    "sameAs": ["https://www.linkedin.com/in/samarthnayyar",
               "https://github.com/samarthdesigns"],
}

SKIP_PREFIX = ("_", "n/", "covers/", "interviews/", "nda/", "framerusercontent.com/", "design-system/", ".")


def git_date(path, first=False):
    args = ["git", "log", "--format=%cI", "--perl-regexp", "--author=^(?!github-actions)"]
    if first:
        args += ["--diff-filter=A", "--follow"]
    else:
        args += ["-1"]
    out = subprocess.run(args + ["--", str(path)], cwd=ROOT, capture_output=True, text=True).stdout.split()
    if not out:
        return datetime.date.today().isoformat()
    return (out[-1] if first else out[0])[:10]


def pages():
    for p in sorted(ROOT.rglob("*.html")):
        rel = p.relative_to(ROOT).as_posix()
        if rel.startswith(SKIP_PREFIX) or rel == "404.html":
            continue
        html = p.read_text(encoding="utf-8")
        robots = re.search(r'<meta[^>]*name="robots"[^>]*>', html)
        if robots and "noindex" in robots.group(0):
            continue
        yield p, rel, html


def canonical(soup, rel):
    c = soup.find("link", rel="canonical")
    if c and c.get("href"):
        return c["href"]
    return f"{SITE}/" if rel == "index.html" else f"{SITE}/{rel}"


LD_RE = re.compile(r'(<script type="application/ld\+json">)(.*?)(</script>)', re.S)


def patch_ld(html, rel):
    published, modified = git_date(ROOT / rel, first=True), git_date(ROOT / rel)

    def fix(m):
        try:
            data = json.loads(m.group(2))
        except json.JSONDecodeError:
            return m.group(0)
        graph = data.get("@graph", [data])
        for i, node in enumerate(graph):
            if node.get("@type") == "Person" and node.get("@id") == PERSON["@id"]:
                graph[i] = PERSON
            elif node.get("@type") in ("Article", "CreativeWork"):
                node.setdefault("datePublished", published)
                node["dateModified"] = modified
                node["author"] = {"@id": PERSON["@id"]}
            elif node.get("@type") in ("ProfilePage", "AboutPage", "CollectionPage"):
                node["dateModified"] = modified
                if node.get("@type") == "ProfilePage":
                    node["mainEntity"] = {"@id": PERSON["@id"]}
        if "@graph" in data:
            data["@graph"] = graph
        return m.group(1) + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + m.group(3)

    return LD_RE.sub(fix, html)


DROP = ["script", "style", "svg", "button", "nav", "aside", "figure", "noscript", "iframe",
        ".mmore", ".comic", ".crumb", ".chips", ".readout", ".hover-tag", "[aria-hidden=true]",
        ".xtrail", ".xthumb", ".toc", ".masthead"]


def page_markdown(soup):
    main = soup.find("main") or soup.body
    main = BeautifulSoup(str(main), "html.parser")
    for sel in DROP:
        for e in main.select(sel):
            e.decompose()
    # "Label" + "Value" table cells -> "Label: value"
    for th in main.select(".th, .statrow .kicker"):
        th.append(": ")
    h = html2text.HTML2Text()
    h.body_width = 0
    h.ignore_images = True
    h.ignore_links = False
    h.protect_links = True
    md = h.handle(str(main))
    md = re.sub(r"\n\s*(\d+\.\s*){2,}\n", "\n", md)       # empty numbered carousels
    md = re.sub(r"\n\s*(\*\s*){2,}\n", "\n", md)           # empty bullet carousels
    md = re.sub(r"\*\*\d+\*\* / \d+\n", "", md)            # slide counters
    md = re.sub(r"\n{3,}", "\n\n", md)
    return md.strip()


def main():
    changed = []
    entries = []
    full = [
        "# Samarth Nayyar: full site text",
        "",
        "> Plain-text copy of every public page on samarthnayyar.com, for AI agents and LLM tools. "
        "Generated from the live HTML on each deploy. The curated index is at "
        f"{SITE}/llms.txt. Contact: contact@samarthnayyar.com.",
        "",
    ]
    order = ["index.html", "resume.html", "case-studies.html", "story.html"]
    plist = sorted(pages(), key=lambda t: (order.index(t[1]) if t[1] in order else 99, t[1]))
    for p, rel, html in plist:
        new = patch_ld(html, rel)
        if new != html:
            changed.append(rel)
            if not CHECK:
                p.write_text(new, encoding="utf-8")
        soup = BeautifulSoup(new, "html.parser")
        url = canonical(soup, rel)
        lastmod = git_date(p)
        entries.append((url, lastmod, rel))
        title = soup.title.get_text(strip=True) if soup.title else rel
        desc = (soup.find("meta", attrs={"name": "description"}) or {}).get("content", "")
        full += ["", "---", "", f"## {title}", "", f"URL: {url}", f"Last updated: {lastmod}"]
        if desc:
            full += ["", f"Summary: {desc}"]
        full += ["", page_markdown(soup)]

    prio = {"index.html": "1.0", "case-studies.html": "0.9", "resume.html": "0.9"}
    xml = ['<?xml version="1.0" encoding="UTF-8"?>',
           '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    for url, lastmod, rel in entries:
        xml += ["  <url>", f"    <loc>{url}</loc>", f"    <lastmod>{lastmod}</lastmod>",
                f"    <priority>{prio.get(rel, '0.8' if rel.startswith('case-studies/') else '0.6')}</priority>",
                "  </url>"]
    xml.append("</urlset>")
    outputs = {"sitemap.xml": "\n".join(xml) + "\n", "llms-full.txt": "\n".join(full).rstrip() + "\n"}
    for name, text in outputs.items():
        f = ROOT / name
        if not f.exists() or f.read_text(encoding="utf-8") != text:
            changed.append(name)
            if not CHECK:
                f.write_text(text, encoding="utf-8")
    print("changed:", ", ".join(changed) if changed else "nothing")
    print("pages:", len(entries))
    if CHECK and changed:
        sys.exit(1)


if __name__ == "__main__":
    main()
