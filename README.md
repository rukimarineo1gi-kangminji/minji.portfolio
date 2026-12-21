# 강민지 포트폴리오

순수 HTML, CSS, JavaScript만으로 처음부터 만든 반응형 자기소개 웹사이트입니다.
외부 라이브러리 없이 **"사용자 이벤트 → 상태 변경 → 화면 업데이트"** 흐름을 직접 구현하는 것을 목표로 했습니다.
필수 요구사항과 **보너스 과제 4개를 모두 구현**했습니다.

- **배포 URL**: https://rukimarineo1gi-kangminji.github.io/minji.portfolio/
- **저장소 URL**: https://github.com/rukimarineo1gi-kangminji/minji.portfolio

<br>

## 📸 스크린샷

<table>
  <tr>
    <th>데스크톱</th>
    <th>모바일</th>
    <th>다크 모드</th>
  </tr>
  <tr>
    <td><img src="images/screenshots/desktop.png" alt="데스크톱 화면" width="260"></td>
    <td><img src="images/screenshots/mobile.png" alt="모바일 화면" width="260"></td>
    <td><img src="images/screenshots/dark.png" alt="다크 모드 화면" width="260"></td>
  </tr>
</table>

<br>

## 🛠 사용 기술 및 개발 환경

| 구분 | 내용 |
|---|---|
| 마크업 | HTML5 (시맨틱 태그) |
| 스타일 | CSS3 (CSS 변수, Flexbox, Grid, 미디어 쿼리, transition) |
| 스크립트 | JavaScript ES6+ (DOM 조작, 이벤트, fetch / async-await, Intersection Observer, localStorage) |
| 외부 API | GitHub REST API (`/users/{id}/repos`), Formspree (문의 메일 전송) |
| 배포 | GitHub Pages |
| 개발 도구 | VS Code, Live Server, Git / GitHub, Microsoft Edge·Chrome 개발자 도구 |

<br>

## 📁 폴더 구조

```
minji-portfolio/
├── index.html            # 메인 페이지 (시맨틱 구조)
├── README.md
├── css/
│   └── style.css         # 전체 스타일, 다크 모드 변수, 반응형
├── js/
│   └── main.js           # 인터랙션, 폼 검사·전송, GitHub API 연동, 필터, 타이핑 효과
└── images/
    ├── profile.jpg       # About 프로필 사진
    └── screenshots/      # README용 스크린샷
```

<br>

## ✅ 최종 결과물 체크

| 항목 | 내용 | 완료 |
|---|---|:---:|
| 반응형 웹사이트 | 모바일·태블릿·데스크톱 레이아웃 최적화 | ✅ |
| 필수 섹션 | Hero, About, Skills, Projects, Contact, Footer | ✅ |
| 인터랙티브 UI | 다크 모드, 햄버거 메뉴, 부드러운 스크롤, 스크롤 애니메이션 | ✅ |
| 폼 유효성 검사 | 필수값·이메일 형식 검사, 에러/성공 메시지, 실제 메일 전송 | ✅ |
| 외부 API 연동 | GitHub 저장소 목록을 Projects에 동적 렌더링 | ✅ |
| 상태 UI | 로딩 / 성공 / 에러 / 빈 상태 표시 | ✅ |
| 상태 유지 | 다크 모드 설정을 localStorage에 저장 | ✅ |
| 배포 | GitHub Pages로 외부 접속 가능 | ✅ |

<br>

## 📋 기능 요구 사항 체크

### 1. 프로젝트 기본 구성
- [x] `index.html`, `css/`, `js/`, `images/`로 역할 분리
- [x] 외부 스타일시트(`css/style.css`)와 JavaScript(`js/main.js`)를 HTML에 연결
- [x] VS Code + Live Server로 실시간 개발 환경 구성

### 2. HTML 구조 (시맨틱 마크업)
- [x] `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` 사용
- [x] Hero(인사말, CTA 버튼) / About(자기소개, 프로필 사진) / Skills(기술 목록) / Projects(GitHub 카드) / Contact(문의 폼) / Footer(저작권, 소셜 링크)
- [x] 네비게이션에 각 섹션으로 이동하는 앵커 링크 (`href="#about"` 등)
- [x] 모든 이미지에 의미 있는 `alt` 속성
- [x] 폼 `<label for>`와 `<input id>` 연결

### 3. CSS 스타일링 (레이아웃 & 반응형)
- [x] 외부 스타일시트 사용 (인라인 스타일 없음)
- [x] `:root`에 색상, 폰트, 간격 CSS 변수 정의
- [x] `[data-theme="dark"]`에 다크 모드 변수 별도 정의
- [x] 네비게이션: **Flexbox** (로고 왼쪽, 메뉴 오른쪽)
- [x] Projects 카드: **Grid** `repeat(auto-fit, minmax(280px, 1fr))`
- [x] 모바일 퍼스트 작성, 브레이크포인트 **768px(태블릿)**, **1024px(데스크톱)**
- [x] 모바일에서 메뉴 숨김 + 햄버거 버튼 표시
- [x] 버튼·카드 hover 효과 + `transition`, 카드 `box-shadow`

#### 📱 모바일 퍼스트로 작성한 이유
CSS의 기본 규칙은 모두 **휴대폰 화면 기준**으로 작성하고, 화면이 넓어질 때만 `@media (min-width: …)`로 배치를 더했습니다.

- **점진적 확장**: 작은 화면에 꼭 필요한 구조(한 줄 배치, 햄버거 메뉴)를 먼저 만들고, 화면이 넓어질수록 배치를 **더해 가는** 방식입니다. 데스크톱을 먼저 만들면 휴대폰에서 배치를 하나씩 **되돌리는** 규칙이 필요하지만, 모바일부터 시작하면 더하기만 하면 되어 코드가 단순해집니다.
- **성능**: 휴대폰은 PC보다 처리 능력과 네트워크가 제한적인 경우가 많습니다. 기본을 가장 단순한 한 줄 배치로 두면, 작은 화면에서는 여러 열 배치 같은 불필요한 규칙이 적용되지 않아 브라우저가 계산할 일이 줄어듭니다.
- **내용 우선**: 한 줄 배치에서는 HTML 순서가 곧 읽는 순서가 됩니다. 이 순서를 먼저 정리해 두면 넓은 화면에서는 옆으로 펼치기만 하면 됩니다.

**📏 브레이크포인트별 레이아웃 변화**

| 화면 폭 | 바뀌는 배치 |
|---|---|
| 기본 (768px 미만) | 햄버거 메뉴, 섹션 한 줄, About 사진이 글 위에 |
| 768px 이상 | 메뉴 가로 펼침, About 사진·글 좌우 배치, Footer 양 끝 정렬 |
| 1024px 이상 | Hero 제목과 프로필 사진 확대 |

Projects 카드는 미디어 쿼리 없이 Grid `auto-fit`으로 1열 → 2열 → 3열이 자동 전환됩니다.

### 4. JavaScript 기초 (DOM & 이벤트)
- [x] `<script defer>`로 연결
- [x] `var` 없이 `const`, `let`만 사용
- [x] HTML `onclick` 없이 `addEventListener`로 이벤트 연결
- [x] `querySelector`, `querySelectorAll`로 요소 선택
- [x] `textContent`, `innerHTML`로 내용 변경
- [x] `classList.add`, `remove`, `toggle`로 클래스 조작
- [x] `click`, `submit`, `scroll`, `input` 이벤트 처리
- [x] `event.preventDefault()`로 폼 기본 동작 방지

### 5. 인터랙션 구현
- [x] **햄버거 메뉴**: 클릭 시 `classList.toggle('active')`로 열기/닫기, 메뉴 링크 클릭 시 자동 닫힘
- [x] **부드러운 스크롤**: `html { scroll-behavior: smooth; }`
- [x] **스크롤 탑 버튼**: 스크롤 300px 이상에서 표시, 클릭 시 맨 위로 이동
- [x] **네비게이션 스타일 변경**: 스크롤 60px 이상에서 배경색·그림자 변경
- [x] **다크 모드**: 토글 시 테마 전환, localStorage 저장으로 새로고침 후에도 유지
- [x] **스크롤 애니메이션**: Intersection Observer(threshold 0.2)로 섹션 등장 효과
- [x] **폼 UX**: 이름·이메일·메시지 필수값 검사, 이메일 형식 검사(정규식), 입력 필드 아래 에러 메시지, 제출 시 성공 메시지

### 6. ES6+ 문법 & 배열 메서드
- [x] 화살표 함수
- [x] 템플릿 리터럴로 프로젝트 카드 HTML 동적 생성
- [x] 구조분해 할당 (`const { scrollY } = window`, `({ name, description, html_url, ... }) =>` 등)
- [x] `map`: GitHub 데이터를 카드 HTML로 변환
- [x] `filter`: fork 저장소 제외, 선택한 언어의 프로젝트만 표시
- [x] `forEach`: 메뉴 링크, 폼 필드, 섹션 순회
- [x] `Array.from`: 타이핑 효과에서 이모지를 깨지지 않게 한 글자씩 분리

### 7. 비동기 처리 & API 연동
- [x] `fetch` + `async/await`로 GitHub API 호출
- [x] **로딩 상태**: 스피너 + "프로젝트를 불러오는 중..."
- [x] **성공 상태**: 저장소 카드 리스트 렌더링
- [x] **에러 상태**: "프로젝트를 불러올 수 없습니다" + 재시도 버튼
- [x] **빈 상태**: "표시할 프로젝트가 없습니다"
- [x] `try/catch` 에러 처리, `response.ok` 확인으로 **403(레이트 리밋)** 등 실패 응답도 에러 상태로 표시

### 8. 상태 관리 패턴
- [x] "사용자 이벤트 → 상태 변경 → 화면 업데이트" 흐름 6가지 구현 (아래 표 참고)
- [x] 선택 과제인 **예시 4(필터 버튼 클릭 → 필터 상태 변경 → 프로젝트 목록 변경)**까지 구현

### 9. 배포
- [x] GitHub Pages 배포, 배포 URL에서 모든 기능 동작 확인
- [x] README에 프로젝트 설명, 사용 기술, 배포 URL, 스크린샷 포함

<br>

## 📏 인터랙션 기준값

| 항목 | 기준값 | 비고 |
|---|---|---|
| 네비게이션 배경 변경 | 스크롤 **60px** 이상 | 과제 기본값 |
| 스크롤 탑 버튼 표시 | 스크롤 **300px** 이상 | 과제 기본값 |
| 스크롤 애니메이션 threshold | **0.2** | 섹션이 20% 보이면 등장 |
| 반응형 브레이크포인트 | **768px** / **1024px** | 태블릿 / 데스크톱 |

<br>

## 🔄 상태 → 렌더링 흐름

| # | 사용자 이벤트 | 상태 변경 | 화면 업데이트 |
|:---:|---|---|---|
| 1 | 다크 모드 버튼 클릭 | `theme` (light ↔ dark), localStorage 저장 | `<html data-theme>` 변경 → CSS 변수로 전체 색상 변경 |
| 2 | 페이지 로드 / 다시 시도 클릭 | `projectState.status` (loading → success / error / empty) | `renderProjects()`가 Projects 섹션을 다시 그림 |
| 3 | 폼 입력 / 제출 | 각 입력 필드의 유효성 결과 | 에러 메시지·빨간 테두리 표시/숨김, 성공 메시지 표시 |
| 4 | 햄버거 버튼 클릭 | 메뉴 열림 여부 (`.active`) | 모바일 메뉴 표시/숨김, 아이콘 ☰ ↔ ✕ |
| 5 | 필터 버튼 클릭 | `projectState.filter` ('all' / 'HTML' / 'CSS' / 'Python' …) | 선택한 언어의 프로젝트만 다시 그림, 선택된 버튼 강조 |
| 6 | 문의 폼 보내기 클릭 | 전송 중 → 성공 / 실패 | 버튼 잠금 + "전송 중...", 성공·실패 메시지 표시 |

특히 GitHub API와 필터 부분은 **상태 객체(`projectState`)를 바꾸면 렌더 함수 하나가 화면을 다시 그리는** 구조로 작성해, 다음 미션인 React의 상태-렌더링 흐름과 같은 방식을 미리 연습했습니다.

<br>

## 🎯 과제 목표 정리

### 1. 시맨틱 태그를 사용한 이유와 구조 설계 기준
- 시맨틱 태그는 태그 이름만으로 역할을 알 수 있어 **스크린리더**와 **검색엔진**이 페이지 구조를 이해할 수 있고, 코드도 읽기 쉬워집니다.
- 설계 기준: 화면을 머리말(`header`) / 본문(`main`) / 꼬리말(`footer`)로 나누고, 본문은 주제별 구역(`section`)으로, 따로 떼어도 의미가 통하는 프로젝트 카드는 `article`로 구성했습니다. 의미 없이 배치를 위해 묶기만 하는 곳에만 `div`를 사용했습니다.

### 2. Flexbox와 Grid의 차이와 선택 기준
- **Flexbox**는 한 방향(가로 또는 세로)으로 요소를 나란히 정렬할 때 사용합니다. → 네비게이션, 버튼 묶음, Skills 태그
- **Grid**는 가로·세로 두 방향의 바둑판 배치에 사용합니다. → Projects 카드 (`auto-fit` + `minmax`로 화면 폭에 따라 칸 수 자동 조절)

### 3. querySelector → addEventListener 흐름
- `querySelector`로 요소를 찾고, `addEventListener`로 "이 요소에 이 이벤트가 일어나면 이 함수를 실행해"라고 연결합니다.
- 함수 안에서 `classList`로 클래스를 바꾸면, CSS에 미리 정의한 상태별 스타일(`.active`, `.show` 등)이 적용되어 화면이 바뀝니다.

### 4. 화살표 함수, 구조분해 할당, 배열 메서드
- **화살표 함수**: 이벤트 리스너, `map`/`forEach` 콜백처럼 짧은 함수를 간결하게 작성
- **구조분해 할당**: 저장소 객체에서 필요한 값(`name`, `description` 등)만 바로 꺼내 사용
- **map**: 저장소 배열 → 카드 HTML 배열로 변환 / **filter**: fork 제외, 선택한 언어의 저장소만 남김 / **forEach**: 여러 요소에 같은 이벤트 연결

### 5. fetch와 async/await, 상태별 UI
- `async/await`로 "응답이 올 때까지 기다렸다가 다음 줄 실행"을 순서대로 작성했습니다.
- 요청 전 **로딩**, 데이터가 있으면 **성공**, 배열이 비었으면 **빈 상태**, 네트워크 오류나 403·404 응답이면 `catch`에서 **에러** 상태로 바꾸고, 상태에 맞는 화면을 그립니다.

### 6. 이벤트 → 상태 변경 → DOM 업데이트
- 위 **상태 → 렌더링 흐름** 표의 6가지 기능이 모두 같은 패턴으로 동작합니다.

<br>

## ⭐ 보너스 과제 (4/4 완료)

| 보너스 | 구현 내용 | 상태 |
|---|---|:---:|
| 프로젝트 필터링 | 저장소 언어로 필터 버튼 자동 생성, `array.filter()`로 선택한 언어만 표시 | ✅ |
| 타이핑 효과 | Hero 소개 문장이 한 글자씩 나타나고 커서가 깜빡임 | ✅ |
| 폼 실제 전송 | Formspree 연동으로 문의 내용을 실제 이메일로 전송 | ✅ |
| 시스템 다크 모드 감지 | `prefers-color-scheme`으로 첫 방문 시 시스템 설정 반영 | ✅ |

### 1. 프로젝트 필터링
- GitHub가 판단한 저장소별 **대표 언어**를 모아 `[전체] [CSS] [Python] [HTML]` 버튼을 자동으로 만듭니다. 새 언어의 저장소가 생기면 버튼도 자동으로 추가됩니다.
- 버튼 클릭 → `projectState.filter` 변경 → `renderProjects()`에서 `repos.filter()`로 해당 언어만 골라 다시 그립니다.
- 버튼은 다시 그려질 때마다 새로 만들어지므로, 부모 요소(`.project-filters`)에 이벤트를 한 번만 연결하는 **이벤트 위임** 방식을 사용했습니다.
- 저장소의 대표 언어는 GitHub가 **코드 양이 가장 많은 언어**로 정하므로, 이 포트폴리오는 CSS로 분류됩니다.

### 2. 타이핑 효과
- 원래 문장을 저장해 두고 화면을 비운 뒤, `setTimeout`으로 0.1초마다 한 글자씩 덧붙입니다.
- 이모지는 내부적으로 두 칸을 차지해 한 칸씩 쓰면 잠깐 `�`로 보이는 문제가 있어, `Array.from()`으로 **이모지도 한 글자로** 나눠 처리했습니다.
- 커서는 CSS `::after`와 `@keyframes` 애니메이션으로 깜빡이게 만들었습니다.

### 3. 폼 실제 전송 (Formspree)
- 유효성 검사를 통과하면 `fetch`의 **POST** 요청과 `FormData`로 Formspree에 전송합니다.
- 전송 중에는 버튼을 잠그고(`disabled`) "전송 중..."을 표시해 중복 제출을 막고, 성공·실패 메시지를 구분해 보여줍니다.
- `try / catch / finally`로 성공·실패와 관계없이 버튼을 원래 상태로 되돌립니다.

### 4. 시스템 다크 모드 감지
- 저장된 테마가 있으면 그 설정을, 없으면 `window.matchMedia('(prefers-color-scheme: dark)')`로 시스템 설정을 따릅니다.

<br>

## 🚫 제약 사항 준수

- [x] React, Vue, jQuery, Bootstrap, Tailwind 등 **외부 라이브러리 미사용** (순수 HTML/CSS/JS)
- [x] `var` 대신 `const`, `let` 사용
- [x] HTML `onclick` 대신 `addEventListener` 사용
- [x] 인라인 스타일(`style="..."`) 미사용 — 화면 변화는 모두 `classList`로 처리
- [x] 최신 Chrome 브라우저에서 정상 동작
- [x] GitHub API 레이트 리밋(시간당 60회) 고려, 403 응답 시 에러 UI 표시

<br>

## 🧩 추가로 신경 쓴 부분

- **접근성**: 버튼에 `aria-label`, 햄버거에 `aria-expanded`, 상태 메시지 영역에 `aria-live` 적용
- **보안**: GitHub 데이터를 HTML로 넣을 때 특수문자를 변환(`escapeHTML`)해 의도치 않은 HTML 실행 방지
- **폼 사용성**: 입력하는 즉시 에러 메시지 갱신, 공백만 입력한 경우도 빈 값으로 처리, `autocomplete` 속성으로 자동 완성 지원
- **파비콘**: 별도 파일 없이 SVG 데이터 URI로 이모지 파비콘 적용
- **이미지 최적화**: 프로필 사진과 스크린샷 용량을 줄여 로딩 속도 개선

<br>

## 📝 개발하며 겪은 문제와 해결

| 문제 | 원인 | 해결 |
|---|---|---|
| `git add` 시 `dubious ownership` 오류 | 작업 폴더가 소유자 정보를 기록하지 않는 USB 드라이브(exFAT)에 있었음 | `safe.directory` 등록 후, 작업 폴더를 C 드라이브로 이동 |
| Live Server 자동 새로고침이 동작하지 않음 | HTML에 `<body>` 태그가 없어 새로고침 스크립트가 삽입되지 않음 | HTML 기본 골격(`!` + Tab)으로 작성 |
| 전체 페이지 스크린샷에서 섹션이 비어 보임 | 스크롤 애니메이션 때문에 아직 화면에 들어오지 않은 섹션이 투명 상태 | 페이지 끝까지 스크롤해 모든 섹션을 표시한 뒤 캡처 |
| 콘솔에 `favicon.ico 404` 표시 | 브라우저가 도메인 루트에서 파비콘을 자동으로 찾음 | `<link rel="icon">`으로 파비콘 지정 (루트 요청 기록은 기능에 영향 없음) |
| 타이핑 효과에서 이모지가 잠깐 `�`로 보임 | 이모지는 두 칸을 차지하는데 한 칸씩 잘라서 출력함 | `Array.from()`으로 이모지를 한 글자 단위로 분리 |
| 공용 PC에서 커밋 작성자가 다른 사람으로 기록됨 | PC 전체 설정(`--global`)이 다른 사용자 정보로 되어 있었음 | 이 저장소에만 `git config user.name / user.email` 등록 후 `--amend --reset-author`로 수정 |
| 공용 PC에서 `git push` 시 403 오류 | 저장된 GitHub 로그인 정보가 다른 사용자 계정이었음 | 원격 주소에 내 아이디를 붙여 계정을 분리하고, 작업 후 자격 증명 제거 |
| 필터를 중복 선택·전체 언어 기준으로 확장 검토 | 저장소마다 언어 목록을 따로 요청해야 해 API 요청이 5배로 증가 | 과제 범위와 레이트 리밋을 고려해 **대표 언어 기준 단일 선택**으로 결정 |