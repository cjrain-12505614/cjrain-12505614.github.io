# 차민수 · AI와 함께 일하고, 만들고, 실험합니다

[![링크 검사](https://github.com/cjrain-12505614/cjrain-12505614.github.io/actions/workflows/check-links.yml/badge.svg)](https://github.com/cjrain-12505614/cjrain-12505614.github.io/actions/workflows/check-links.yml)

GitHub Pages 포트폴리오입니다. 25년차 제품 PM이 AI 여럿과 함께 일하고 만든 것을 네 페이지로 소개합니다.

| 페이지 | 내용 |
|---|---|
| `index.html` | 소개 · 숫자로 보는 변화 · 협업·기술·통제 세 갈래 |
| `work.html` | 업무 속 AI — 혼자 쓰던 도구(Douzone-Forge)가 사내 AI 업무 환경이 되기까지, 126판의 진화사 |
| `life.html` | 일상 속 AI — 군에 간 아들과 가족이 편지를 주고받는 「우리 가족 우체통」 |
| `lab.html` | AI 연구소 — AI 여럿을 같은 조건으로 비교·검증한 실험 7가지 |

옛 주소 `forge.html` · `mailbox.html` · `demo.html` 은 새 페이지로 넘어갑니다.

## 만든 방식

- 정적 HTML·CSS만 씁니다. 외부 라이브러리·CDN·웹폰트가 없습니다
- 스크롤 모션은 CSS 스크롤 애니메이션(`animation-timeline`)으로 만들었고, 「동작 줄이기」 설정이면 모션 없이 모든 내용이 보입니다
- 사진은 사람이 없는 Pexels 무료 사진입니다(`assets/img/CREDITS.md`). 연구소 카드 영상은 HTML 장면을 녹화해 만들었습니다
- 회사 내부 정보(고객·동료·사내 주소·내부 수치)와 가족 개인정보는 싣지 않습니다
- PR마다 GitHub Actions가 `tools/check_links.py`로 페이지 안 링크·이미지·영상 경로를 검사합니다

## 변경 이력

모든 변경은 작업 브랜치 → Pull Request → `main` 병합으로 들어갑니다(`main` 직접 push는 보호 규칙으로 막아 두었습니다). 공개 주소 <https://cjrain-12505614.github.io> 는 `main`에서 GitHub Pages로 배포됩니다.

| PR | 날짜 | 내용 |
|---|---|---|
| #1 | 2026-11-23 | 프로필과 개인 AI 실험 사례로 첫 공개 |
| #2 | 2026-11-23 | 우리 가족 우체통 사례 페이지 |
| #3 | 2026-11-23 | Douzone-Forge 사례 페이지(공개 가능한 범위) |
| #4 | 2026-12-06 | `.gitignore` — macOS·편집기 파일과 비밀 정보 차단 |
| #5 | 2026-12-07 | 1차 완성본 — 4페이지 재구성(소개 · 업무 속 AI · 일상 속 AI · AI 연구소), 스크롤 모션, 옛 주소 넘김 |
| #7 | 2026-12-10 | 최종 다듬기(이슈 #6) — 은유 표현 정리, 기기 이름 일반화, 링크 자동 검사, 맥락 구조도의 없는 글꼴 파일 요청(404 3건) 제거 |
| #9 | 2026-12-10 | 일상 속 AI 현황을 12-10 기준으로 갱신(이슈 #8) — 앱 기능·알림·설치 단계, 기술 표 수치 |
| #10 | 2026-12-10 | README 정정 — 실험 수(7가지)와 변경 이력 |
