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


// =========================================================
// 5. Contact 폼 유효성 검사
//    입력/제출(이벤트) → 유효성 상태 변경 → 에러 메시지 표시/숨김(화면)
// =========================================================
const contactForm = document.querySelector('.contact-form');
const formSuccess = document.querySelector('.form-success');
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// 입력칸 하나를 검사해서 에러 메시지를 돌려줌 (문제 없으면 빈 문자열)
const validateField = (field) => {
  const { name, value } = field;          // 구조분해 할당
  const trimmed = value.trim();           // 앞뒤 공백 제거

  if (trimmed === '') {
    const labels = { name: '이름을', email: '이메일을', message: '메시지를' };
    return `${labels[name]} 입력해주세요.`;   // 템플릿 리터럴
  }
  if (name === 'email' && !EMAIL_PATTERN.test(trimmed)) {
    return '올바른 이메일 형식이 아닙니다. (예: example@email.com)';
  }
  return '';
};

// 검사 결과(상태)를 화면에 반영
const showFieldError = (field, message) => {
  const group = field.closest('.form-group');
  const errorText = group.querySelector('.error-message');

  errorText.textContent = message;
  if (message) {
    group.classList.add('error');
  } else {
    group.classList.remove('error');
  }
};

const formFields = contactForm.querySelectorAll('input, textarea');

// 입력하는 동안: 해당 칸만 다시 검사해서 에러를 바로 지워줌
formFields.forEach((field) => {
  field.addEventListener('input', () => {
    showFieldError(field, validateField(field));
    formSuccess.textContent = '';
  });
});

// 제출할 때: 모든 칸 검사 → 통과하면 Formspree로 실제 전송
const FORMSPREE_URL = 'https://formspree.io/f/moewlvoj';
const submitBtn = contactForm.querySelector('button[type="submit"]');

contactForm.addEventListener('submit', async (event) => {
  event.preventDefault();   // 페이지 새로고침(기본 동작) 막기

  let isValid = true;
  formFields.forEach((field) => {
    const message = validateField(field);
    showFieldError(field, message);
    if (message) isValid = false;
  });

  if (!isValid) {
    formSuccess.textContent = '';
    contactForm.querySelector('.form-group.error input, .form-group.error textarea').focus();
    return;
  }

  // 전송 중 상태: 버튼을 잠가서 여러 번 눌리지 않게
  submitBtn.disabled = true;
  submitBtn.textContent = '전송 중...';
  formSuccess.textContent = '';
  formSuccess.classList.remove('form-fail');

  try {
    const response = await fetch(FORMSPREE_URL, {
      method: 'POST',
      body: new FormData(contactForm),            // 폼의 name 속성 기준으로 값을 묶어줌
      headers: { Accept: 'application/json' },
    });

    if (!response.ok) {
      throw new Error(`Formspree 오류: ${response.status}`);
    }

    const name = contactForm.querySelector('#name').value.trim();
    formSuccess.textContent = `${name}님, 메시지가 전송되었습니다. 감사합니다!`;
    contactForm.reset();
  } catch (error) {
    console.error(error);
    formSuccess.textContent = '전송에 실패했습니다. 잠시 후 다시 시도해주세요.';
    formSuccess.classList.add('form-fail');
  } finally {
    // 성공이든 실패든 버튼은 다시 원래대로
    submitBtn.disabled = false;
    submitBtn.textContent = '보내기';
  }
});


// =========================================================
// 6. GitHub API 연동 (fetch + async/await) + 보너스: 언어별 필터
//    API 호출 → 로딩/성공/에러/빈 상태 변경 → Projects 화면 변경
//    필터 버튼 클릭 → filter 상태 변경 → 프로젝트 목록 변경
// =========================================================
const GITHUB_USERNAME = 'rukimarineo1gi-kangminji';
const API_URL = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`;

const projectStatus = document.querySelector('.project-status');
const projectFilters = document.querySelector('.project-filters');
const projectList = document.querySelector('.project-list');

// 상태(state): 화면에 무엇을 보여줄지 결정하는 데이터
const projectState = {
  status: 'idle',   // 'loading' | 'success' | 'error' | 'empty'
  repos: [],
  filter: 'all',    // 'all' 또는 언어 이름 (예: 'HTML', 'Python')
};

// 저장소 설명 등에 <, > 같은 글자가 있어도 HTML로 해석되지 않게 바꿔줌
const escapeHTML = (text) =>
  text.replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]);

// 언어가 없는 저장소는 '기타'로 취급
const getLanguage = (repo) => repo.language ?? '기타';

// 저장소 하나 → 카드 HTML 하나 (map에서 사용)
const createProjectCard = (repo) => {
  const { name, description, html_url, stargazers_count } = repo;
  return `
    <article class="project-card">
      <h3 class="project-name">${escapeHTML(name)}</h3>
      <p class="project-desc">${description ? escapeHTML(description) : '설명이 없습니다.'}</p>
      <p class="project-meta">⭐ ${stargazers_count} · ${getLanguage(repo)}</p>
      <a href="${html_url}" class="project-link" target="_blank" rel="noopener">저장소 보기 →</a>
    </article>
  `;
};

// 필터 버튼 그리기: 저장소들의 언어 목록으로 버튼을 만듦
const renderFilters = () => {
  const { repos, filter } = projectState;
  const languages = [...new Set(repos.map(getLanguage))];   // 중복 제거
  const options = ['all', ...languages];

  projectFilters.innerHTML = options
    .map((option) => `
      <button type="button"
        class="filter-btn ${option === filter ? 'active' : ''}"
        data-filter="${option}">
        ${option === 'all' ? '전체' : option}
      </button>
    `)
    .join('');
};

// 렌더링: 상태를 보고 화면을 그림 (화면을 바꾸는 곳은 여기 한 곳뿐)
const renderProjects = () => {
  const { status, repos, filter } = projectState;

  if (status === 'loading') {
    projectStatus.innerHTML = `
      <div class="spinner" aria-hidden="true"></div>
      <p>프로젝트를 불러오는 중...</p>
    `;
    projectFilters.innerHTML = '';
    projectList.innerHTML = '';
    return;
  }

  if (status === 'error') {
    projectStatus.innerHTML = `
      <p class="status-error">프로젝트를 불러올 수 없습니다.</p>
      <button type="button" class="btn btn-primary retry-btn">다시 시도</button>
    `;
    projectFilters.innerHTML = '';
    projectList.innerHTML = '';
    projectStatus.querySelector('.retry-btn').addEventListener('click', loadProjects);
    return;
  }

  if (status === 'empty') {
    projectStatus.innerHTML = '<p>표시할 프로젝트가 없습니다.</p>';
    projectFilters.innerHTML = '';
    projectList.innerHTML = '';
    return;
  }

  // success: 필터 상태에 맞는 저장소만 골라서 그림
  const visibleRepos =
    filter === 'all' ? repos : repos.filter((repo) => getLanguage(repo) === filter);

  projectStatus.innerHTML = '';
  renderFilters();
  projectList.innerHTML = visibleRepos.map(createProjectCard).join('');
};

// 상태를 바꾸고 → 바로 다시 그림
const setProjectState = (newState) => {
  Object.assign(projectState, newState);
  renderProjects();
};

// 필터 버튼 클릭 (버튼이 다시 그려져도 동작하도록 부모 상자에 한 번만 연결)
projectFilters.addEventListener('click', (event) => {
  const button = event.target.closest('.filter-btn');
  if (!button) return;   // 버튼이 아닌 곳을 클릭했으면 무시

  setProjectState({ filter: button.dataset.filter });
});

// 데이터 가져오기
async function loadProjects() {
  setProjectState({ status: 'loading' });

  try {
    const response = await fetch(API_URL);

    // 403(요청 횟수 초과), 404(아이디 없음) 등은 fetch가 실패로 보지 않으므로 직접 확인
    if (!response.ok) {
      throw new Error(`GitHub API 오류: ${response.status}`);
    }

    const data = await response.json();
    const repos = data.filter((repo) => !repo.fork);   // 남의 저장소를 복사한 것(fork) 제외

    if (repos.length === 0) {
      setProjectState({ status: 'empty', repos: [], filter: 'all' });
    } else {
      setProjectState({ status: 'success', repos, filter: 'all' });
    }
  } catch (error) {
    console.error(error);
    setProjectState({ status: 'error', repos: [], filter: 'all' });
  }
}

loadProjects();


// =========================================================
// 7. 보너스: 타이핑 효과
// =========================================================
const typingEl = document.querySelector('.typing');
const fullText = typingEl.textContent;   // 원래 문장을 기억해두기
const chars = Array.from(fullText);      // 이모지도 한 글자로 나누기
typingEl.textContent = '';               // 화면의 문장은 비우기

let index = 0;                           // 지금 몇 번째 글자를 쓸 차례인지

const typeNextChar = () => {
  if (index < chars.length) {
    typingEl.textContent += chars[index];   // 한 글자 덧붙이기
    index++;                                 // 다음 글자로
    setTimeout(typeNextChar, 100);          // 0.1초 후 다시 실행
  }
};

typeNextChar();