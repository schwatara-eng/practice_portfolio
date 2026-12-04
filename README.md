<div align="center">

<sub>SLIDE 01 / 09</sub>

# 🗂️ 과제 포트폴리오 웹페이지

### 수업에서 만든 작업을 카드 한 장씩.

AI 데이터 저널리즘 과정의 실습·팀 과제와 개인 프로젝트를 카드로 모은 포트폴리오

`HTML` · `CSS` · `JavaScript` · `JSON` · `fetch()`

[과제 포트폴리오 바로가기](https://vibecoding-xi.vercel.app/)

</div>

<br>

---

<sub>SLIDE 02 / 09</sub>

## 🔎 무엇을 보여 주나

> **카드 상세 창에서 작품 이미지와 영상, 기획 의도, 작업 과정, 공개 사이트와 원본 링크를 본다.**

```
분류 필터 → 과제 카드 → 상세 창
AI영상·Opal·웹사이트·웹앱   썸네일·제목·과목·날짜   이미지·영상·사용 툴·기획 의도·작업 과정·링크
```

<br>

---

<sub>SLIDE 03 / 09</sub>

## ⭐ 대표 프로젝트

| 프로젝트 | 소개 |
| :--- | :--- |
| [**서울 교통안전 라이브**](https://seoul-traffic-newsroom-z0ffv.beigemango7.chatgpt.site/) | 서울의 고령 보행사고 통계와 보호구역을 지도와 차트로 살펴보는 팀 프로젝트 |
| [**최미라의 출판편집 포트폴리오**](https://schwatara-eng.github.io/CMR_book_portfolio/) | 참여 도서와 출판 기획·편집 경력을 정리한 개인 아카이브 |
| [**drawing SOOBI**](https://drawing-soobi.beigemango7.chatgpt.site/) | 소수빈을 좋아하는 친구에게 선물하려고 만든 팬아트 갤러리 · [원본 저장소](https://github.com/schwatara-eng/odengsoobi) |

<br>

---

<sub>SLIDE 04 / 09</sub>

## 🖥️ 화면 구성

| 영역 | 내용 |
| :--- | :--- |
| 상단 메뉴 | 이름, Portfolio, 작품·소개·연락처 이동 |
| 자기소개 | 프로필 사진, 한 줄 소개, 태그 |
| 분류 필터 | 전체, AI영상, Opal, 웹사이트, 웹앱 |
| 과제 카드 | 썸네일, 제목, 분류, 과목, 날짜 |
| 상세 창 | 이미지·영상, 과목, 제출일, 사용 툴, 기획 의도, 작업 과정, 링크 |
| 소개 | 수강 과정 정보 |
| 연락처 | 이메일, Instagram |

**상세 창의 버튼 규칙**

- `app` 링크 → **웹사이트 보기** 또는 **웹앱 보기** 버튼
- `file` 링크 → **원본 파일 보기** 버튼
- 공개 사이트와 영상 링크가 모두 없으면 → **미공개** 표시

<br>

---

<sub>SLIDE 05 / 09</sub>

## 🗂️ 폴더 구성 · 실행

```
portfolio/
├─ index.html      페이지의 뼈대
├─ style.css       디자인과 화면 배치
├─ script.js       데이터 처리와 화면 동작
├─ data.json       과제 데이터
├─ README.md       프로젝트 설명
└─ images/         이미지 파일 폴더
```

**실행** — VS Code에서 폴더를 열고 **Live Server**로 연다

**1.** 확장 프로그램 **Live Server**를 설치한다

**2.** `index.html`을 마우스 오른쪽 버튼으로 누른다

**3.** **Open with Live Server**를 고른다

> ⚠️ `index.html`을 더블클릭해서 열면 `fetch()`가 정상 작동하지 않을 수 있다. Live Server처럼 로컬 HTTP 서버로 실행한다.

<br>

---

<sub>SLIDE 06 / 09</sub>

## 🧾 JSON 데이터 구조

과제 정보는 `data.json`에 **배열** 형태로 저장한다.

```json
[
  {
    "title": "숫자로 보는 2026 아이치·나고야 아시안 게임",
    "category": "AI영상",
    "course": "AI 데이터 저널리즘",
    "date": "2026.09",
    "tools": "ChatGPT, Midjourney, CapCut",
    "intent": "아시안 게임 개최 현황을 숫자를 통해 전해드립니다.",
    "process": "기획 구성 → 스토리보드 및 대본 작성 → 이미지 및 영상 생성 → TTS 생성 → 최종편집",
    "youtube": "유튜브 영상 ID",
    "embed": "",
    "app": "",
    "images": ["images/썸네일.png"],
    "file": ""
  }
]
```

<br>

---

<sub>SLIDE 07 / 09</sub>

## ⚙️ JSON 데이터 불러오기

`script.js`에서 `fetch()`로 `data.json`을 불러온다.

```javascript
let WORKS = [];

fetch("data.json")
  .then(function(response) {
    return response.json();
  })
  .then(function(data) {
    WORKS = data;

    showFilters();
    showCards();
  });
```

**데이터 처리 흐름**

```
data.json → fetch() → response.json() → JavaScript 객체/배열 → WORKS → showFilters() · showCards() → 웹페이지 출력
```

**주요 JavaScript 기능**

| 기능 | 쓰임 |
| :--- | :--- |
| `fetch()` | 외부 JSON 파일 불러오기 |
| `response.json()` | JSON 데이터를 JavaScript에서 쓸 수 있게 변환 |
| `querySelector()` / `getElementById()` | HTML 요소 찾기 |
| `forEach()` | 여러 과제 데이터를 하나씩 처리 |
| `filter()` | 선택한 분류의 과제만 추출 |
| `innerHTML` | 카드와 상세 내용을 화면에 출력 |
| `addEventListener()` | 클릭 등 사용자 동작 처리 |

<br>

---

<sub>SLIDE 08 / 09</sub>

## ➕ 과제 추가 방법

> **`script.js`는 고치지 않는다. `data.json`에 객체 하나만 더한다.**

```json
{
  "title": "새 과제 제목",
  "category": "AI영상",
  "course": "AI 데이터 저널리즘",
  "date": "2026.09",
  "tools": "사용한 도구",
  "intent": "기획 의도",
  "process": "작업 과정",
  "youtube": "",
  "embed": "",
  "app": "",
  "images": ["images/이미지파일.png"],
  "file": ""
}
```

<sub>여러 과제 객체 사이에는 쉼표(`,`)가 필요하다.</sub>

<br>

---

<div align="center">

<sub>SLIDE 09 / 09</sub>

## 📝 이번 실습에서 익힌 것

**HTML/CSS → JavaScript → JSON → fetch → DOM → 웹페이지 출력**

</div>

과제 데이터를 JavaScript 코드 안에 직접 쓰는 대신 별도의 `data.json` 파일로 분리하고, `fetch()`로 불러와 기존 화면에 출력하는 방식을 적용했다.

<div align="center">

<br>

**데이터는 파일에, 화면은 코드에.**

</div>
