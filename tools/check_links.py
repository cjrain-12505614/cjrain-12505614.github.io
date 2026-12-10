"""사이트 안 링크·이미지·영상·CSS url() 경로가 실제 파일을 가리키는지 검사한다.

외부 주소(http·https·mailto·data)와 같은 페이지 안 앵커(#...)는 건너뛴다.
문제가 하나라도 있으면 종료 코드 1로 끝나 PR 검사가 실패한다.
"""
import pathlib, re, sys, urllib.parse

ROOT = pathlib.Path(__file__).resolve().parent.parent
ATTR = re.compile(r'''(?:href|src|poster)\s*=\s*["']([^"']+)["']''', re.I)
CSSURL = re.compile(r'''url\(\s*["']?([^"')]+)["']?\s*\)''', re.I)  # <style>·CSS 파일 안 url()
SKIP = ("http://", "https://", "mailto:", "tel:", "data:", "javascript:", "#")

pages = sorted(p for p in ROOT.rglob("*.html") if ".git" not in p.parts)
sheets = sorted(p for p in ROOT.rglob("*.css") if ".git" not in p.parts)
problems, checked = [], 0
for page in pages + sheets:
    text = page.read_text(encoding="utf-8")
    rel = page.relative_to(ROOT)
    if page.suffix == ".html" and not re.search(r"<title>[^<]+</title>", text):
        problems.append(f"{rel}: <title> 없음")
    refs = CSSURL.findall(text) + (ATTR.findall(text) if page.suffix == ".html" else [])
    for raw in refs:
        if raw.startswith(SKIP):
            continue
        path = urllib.parse.unquote(raw.split("#")[0].split("?")[0])
        if not path:
            continue
        target = (page.parent / path).resolve()
        if target.is_dir():
            target = target / "index.html"
        checked += 1
        if not target.exists():
            problems.append(f"{rel}: 없는 경로 {raw}")

print(f"페이지 {len(pages)}개 · CSS {len(sheets)}개 · 내부 경로 {checked}개 검사")
for p in problems:
    print("  ✗", p)
sys.exit(1 if problems else 0)
