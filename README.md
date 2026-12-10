# 강민지 포트폴리오

순수 HTML, CSS, JavaScript만으로 만든 반응형 자기소개 웹사이트입니다.
외부 라이브러리 없이 "사용자 이벤트 → 상태 변경 → 화면 업데이트" 흐름을 직접 구현하는 것을 목표로 했습니다.

## 🔗 배포 URL

https://rukimarineo1gi-kangminji.github.io/minji.portfolio/

## 🛠 사용 기술

- HTML5 (시맨틱 마크업)
- CSS3 (CSS 변수, Flexbox, Grid, 미디어 쿼리)
- JavaScript (ES6+, DOM 조작, fetch / async-await, Intersection Observer, localStorage)
- GitHub REST API
- GitHub Pages (배포)
- 개발 환경: VS Code + Live Server

## 📁 폴더 구조

```
minji-portfolio/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── main.js
└── images/
    ├── profile.jpg
    └── screenshots/
```

## ✨ 주요 기능

### 반응형 레이아웃 (모바일 퍼스트)
- 기본 스타일은 모바일 기준으로 작성
- 768px 이상: 태블릿 레이아웃 (메뉴 가로 배치, About 사진·글 좌우 배치)
- 1024px 이상: 데스크톱 레이아웃
- 네비게이션은 Flexbox, Projects 카드는 Grid(`auto-fit`, `minmax`)로 구성

### 인터랙션
- 햄버거 메뉴 토글 (모바일)
- 부드러운 스크롤
- 스크롤 시 네비게이션 배경 변경
- 맨 위로 이동 버튼
- 다크 모드 토글 (localStorage 저장, 새로고침 후에도 유지)
- 시스템 다크 모드 감지 (`prefers-color-scheme`) — 보너스
- 스크롤 애니메이션 (Intersection Observer)

### Contact 폼 유효성 검사
- 필수값 검증 (빈 칸·공백만 입력 시 제출 불가)
- 이메일 형식 검증 (정규식)
- 입력 필드 아래 에러 메시지 표시, 입력 시 즉시 갱신
- `event.preventDefault()`로 새로고침 방지 후 성공 메시지 표시

### GitHub API 연동
- `fetch` + `async/await`로 본인 저장소 목록 조회
- `map`으로 데이터를 카드 HTML로 변환, `filter`로 fork 저장소 제외
- 로딩(스피너) / 성공(카드 목록) / 에러(재시도 버튼) / 빈 상태 UI 처리
- 403(요청 횟수 초과) 등 실패 응답도 `try/catch`로 에러 상태 처리

## 📏 인터랙션 기준값

| 항목 | 기준값 |
|---|---|
| 네비게이션 배경 변경 | 스크롤 60px 이상 |
| 맨 위로 버튼 표시 | 스크롤 300px 이상 |
| 스크롤 애니메이션 threshold | 0.2 |

## 🔄 상태 → 렌더링 흐름

| 이벤트 | 상태 변경 | 화면 업데이트 |
|---|---|---|
| 다크 모드 버튼 클릭 | `theme` (light ↔ dark), localStorage 저장 | `<html data-theme>` 변경 → 전체 색상 변경 |
| API 호출 / 다시 시도 클릭 | `projectState.status` (loading → success / error / empty) | `renderProjects()`가 Projects 섹션 다시 그림 |
| 폼 입력 / 제출 | 각 필드의 유효성 결과 | 에러 메시지 표시·숨김, 성공 메시지 표시 |
| 햄버거 버튼 클릭 | 메뉴 열림 여부 (`.active`) | 모바일 메뉴 표시·숨김 |

## 📸 스크린샷

### 데스크톱
![데스크톱 화면](images/screenshots/desktop.png)

### 모바일
![모바일 화면](images/screenshots/mobile.png)

### 다크 모드
![다크 모드 화면](images/screenshots/dark.png)