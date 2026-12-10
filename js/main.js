// =========================================================
// 0. 요소 선택 (querySelector / querySelectorAll)
// =========================================================
const header = document.querySelector('.header');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const themeToggle = document.querySelector('.theme-toggle');
const scrollTopBtn = document.querySelector('.scroll-top');
const sections = document.querySelectorAll('main section');

// 기준값 (README에 적을 값)
const HEADER_SCROLL_POINT = 60;   // 이만큼 내려가면 헤더 배경 변경
const SCROLL_TOP_POINT = 300;     // 이만큼 내려가면 맨 위로 버튼 표시
const REVEAL_THRESHOLD = 0.2;     // 섹션이 20% 보이면 나타나는 효과


// =========================================================
// 1. 햄버거 메뉴 토글
//    클릭(이벤트) → 메뉴 열림 여부(상태) 변경 → 메뉴 보이기/숨기기(화면)
// =========================================================
hamburger.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('active');   // 붙어 있으면 떼고, 없으면 붙임

  hamburger.textContent = isOpen ? '✕' : '☰';
  hamburger.setAttribute('aria-expanded', isOpen);
  hamburger.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
});

// 메뉴 링크를 누르면 (모바일에서) 메뉴 닫기
navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
    hamburger.textContent = '☰';
    hamburger.setAttribute('aria-expanded', false);
    hamburger.setAttribute('aria-label', '메뉴 열기');
  });
});

// ※ 부드러운 스크롤은 CSS의 html { scroll-behavior: smooth; }로 처리하고 있어요.


// =========================================================
// 2. 스크롤 이벤트: 헤더 배경 변경 + 맨 위로 버튼 표시
// =========================================================
const handleScroll = () => {
  const { scrollY } = window;   // 구조분해 할당: window.scrollY 값을 꺼냄

  if (scrollY >= HEADER_SCROLL_POINT) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }

  if (scrollY >= SCROLL_TOP_POINT) {
    scrollTopBtn.classList.add('show');
  } else {
    scrollTopBtn.classList.remove('show');
  }
};

window.addEventListener('scroll', handleScroll);
handleScroll();   // 새로고침했을 때 이미 스크롤된 위치일 수 있으니 한 번 실행

// 맨 위로 버튼 클릭
scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


// =========================================================
// 3. 다크 모드 + 로컬스토리지 저장
//    클릭(이벤트) → theme 값(상태) 변경 → data-theme 속성으로 전체 색 변경(화면)
// =========================================================
const THEME_KEY = 'theme';

const applyTheme = (theme) => {
  document.documentElement.setAttribute('data-theme', theme);  // <html data-theme="...">
  themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
  themeToggle.setAttribute(
    'aria-label',
    theme === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환'
  );
};

// 처음 열 때: 저장된 값 → 없으면 시스템 설정(보너스) → 없으면 라이트
const savedTheme = localStorage.getItem(THEME_KEY);
const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
const initialTheme = savedTheme ?? (systemPrefersDark ? 'dark' : 'light');
applyTheme(initialTheme);

themeToggle.addEventListener('click', () => {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';

  applyTheme(nextTheme);
  localStorage.setItem(THEME_KEY, nextTheme);   // 새로고침해도 유지되도록 저장
});


// =========================================================
// 4. 스크롤 애니메이션 (Intersection Observer)
//    섹션이 화면에 20% 이상 들어오면 .visible을 붙여서 나타나게 함
// =========================================================
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach(({ isIntersecting, target }) => {
      if (isIntersecting) {
        target.classList.add('visible');
        observer.unobserve(target);   // 한 번 나타나면 더 이상 지켜보지 않음
      }
    });
  },
  { threshold: REVEAL_THRESHOLD }
);

sections.forEach((section) => {
  if (section.id === 'hero') return;   // 첫 화면은 바로 보여야 하니 제외
  section.classList.add('reveal');
  revealObserver.observe(section);
});