# 학술 · 프로젝트 아카이브 운영 가이드

수학, 광메카트로닉스공학, 정책학을 전공하는 대학생 3인이 GitHub Pages(Jekyll)로 운영하는 정적 아카이브 웹사이트입니다.

---

## 1. 새 글 올리는 순서 (GitHub 웹 기준)

코딩 도구를 설치하지 않아도 GitHub 웹사이트에서 바로 글을 올릴 수 있습니다.

1. 저장소에서 `_templates/post-template.md` 파일을 열고 전체 내용을 복사합니다.
2. `_posts` 폴더로 이동해 우측 상단 **Add file → Create new file**을 클릭합니다.
3. 파일 이름을 `YYYY-MM-DD-영문제목.md` 형식으로 입력합니다. (예: `2026-12-25-optics-lens-design.md`)
4. 복사한 템플릿을 붙여넣고 상단 메타데이터(`title`, `author`, `category`, `date`, `tags`, `summary`)와 본문을 작성합니다.
5. 우측 상단 **Commit changes**를 눌러 `main` 브랜치에 저장하면 1~2분 내로 사이트에 자동 반영됩니다.

> **임시저장 팁:** 작성 중인 글을 숨기고 싶다면 메타데이터의 `draft: false`를 `draft: true`로 바꾸세요.

---

## 2. 이미지 · 첨부파일 저장 경로 및 링크 예시

* **저장 폴더 규칙:** `assets/images/YYYY-MM-DD-영문제목/` 폴더를 만들고 이미지나 PDF를 업로드합니다.
* **본문 작성 예시:**
  ```html
  <figure>
    <img src="{{ '/assets/images/2026-12-25-optics-lens/fig1.png' | relative_url }}" alt="렌즈 광선 추적 결과 그래프" />
    <figcaption>그림 1. 초점 거리별 구면수차 비교</figcaption>
  </figure>
  ```
* `relative_url` 필터를 사용하면 도메인이나 저장소 이름이 바뀌어도 이미지가 깨지지 않습니다.

---

## 3. 팀명 · 도메인 · 카테고리 변경 시 수정할 파일

* **팀명, 로고, 소개 문구, 멤버 정보, 메뉴, 카테고리:** `_config.yml` 파일 **한 곳만** 수정하면 모든 페이지에 자동 반영됩니다.
* **도메인 / 저장소 경로 변경:** `_config.yml`의 `url`과 `baseurl`만 수정하세요.
  * 조직 루트 도메인(`https://조직명.github.io/`): `baseurl: ""`
  * 저장소 하위 경로(`https://아이디.github.io/저장소명/`): `baseurl: "/저장소명"`
* **공모전 · 프로젝트 결과물 추가:** `_data/projects.yml` 파일에 항목을 추가하면 `projects.html`에 자동 표시됩니다.

---

## 4. 로컬 테스트 및 배포 후 체크리스트

### 로컬 테스트 방법 (선택)
Jekyll은 GitHub Pages에 push하면 자동 빌드되므로 로컬 설치가 필수는 아닙니다. 로컬에서 미리 보려면 Ruby/Bundler 설치 후 아래 명령어를 실행합니다.
```bash
bundle exec jekyll serve
```
(브라우저에서 `http://127.0.0.1:4000` 접속)

### 배포 후 체크리스트
- [ ] **GitHub Pages 설정:** 저장소 `Settings → Pages → Source`가 `Deploy from a branch` (`main` / `/ (root)`)로 되어 있는가?
- [ ] **수식 렌더링:** 예시 글에서 `$$...$$` 인라인·블록 수식의 언더스코어(`_`)와 백슬래시(`\`)가 깨지지 않고 KaTeX로 출력되는가?
- [ ] **모바일 메뉴:** 스마트폰 화면 폭에서 상단 햄버거(`☰`) 버튼이 정상 작동하고 메뉴가 넘치지 않는가?
- [ ] **필터링·정렬:** `전체 아카이브`에서 작성자별·태그별 필터와 최신순/오래된순 정렬이 정상 작동하는가?
- [ ] **하위 경로 이미지 & 공유 미리보기:** 글 상세 페이지의 이미지가 정상 표시되고, 카카오톡/디스코드에 링크 공유 시 제목·설명이 뜨는가?
