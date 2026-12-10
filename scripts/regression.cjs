// 리딩펭귄 회귀 테스트: 이미 완성한 기능이 새 수정으로 깨지지 않았는지 확인합니다.
// 사용법: node scripts/regression.cjs <base URL>   예) node scripts/regression.cjs http://localhost:8799/
// base URL은 미리보기 폴더(상대 경로, index.html) 또는 astro preview 서버 모두 가능합니다.
const { chromium } = require('playwright');

const BASE = (process.argv[2] || 'http://localhost:4321/').replace(/\/?$/, '/');
const STATIC = /8799|index\.html/.test(BASE) || process.argv.includes('--static');
const page = (p) => (STATIC ? BASE + (p ? p + '/index.html' : 'index.html') : BASE + p);

let fails = 0;
const ok = (cond, msg) => {
  console.log((cond ? 'PASS ' : 'FAIL ') + msg);
  if (!cond) fails++;
};

async function open(p, url) {
  await p.goto(url, { waitUntil: 'domcontentloaded' });
  await p.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
  await p.waitForTimeout(800);
}

async function clickEl(p, sel) {
  const h = await p.$(sel);
  await h.evaluate((e) => e.scrollIntoView({ block: 'center' }));
  await p.waitForTimeout(700);
  await h.click({ force: true });
}

(async () => {
  const b = await chromium.launch();
  for (const [name, w, h, touch] of [
    ['desktop', 1280, 800, false],
    ['mobile', 390, 844, true],
  ]) {
    const p = await b.newPage({ viewport: { width: w, height: h }, hasTouch: touch, isMobile: touch });
    const errs = [];
    p.on('pageerror', (e) => errs.push(e.message));
    const tag = (m) => `[${name}] ${m}`;

    // 1. 스토리북 캐러셀: 옆 책 클릭은 가운데로만, 가운데 책 클릭은 상세 화면으로
    await open(p, page(''));
    const S = '#books-shelves .rp-shelf-panel:nth-of-type(1)';
    await clickEl(p, '#books-shelves .rp-cf-item[data-i="1"]');
    await p.waitForTimeout(900);
    ok(/index\.html$|\/$/.test(p.url()) && !/books\//.test(p.url()), tag('옆 책 클릭은 이동하지 않음'));
    const onCap = await p.$eval('#books-shelves .rp-cf-cap.is-on', (e) => e.textContent.includes('BOOK 2'));
    ok(onCap, tag('옆 책 클릭 후 Book 2가 가운데로 옴'));
    await clickEl(p, '#books-shelves .rp-cf-prev');
    await p.waitForTimeout(900);
    await clickEl(p, '#books-shelves .rp-cf-item[data-i="0"]');
    await p.waitForURL(/books\/1-storybook/, { timeout: 5000 }).catch(() => {});
    ok(/books\/1-storybook/.test(p.url()), tag('가운데 스토리북 클릭 시 상세 화면 열림'));

    // 2. 상세 화면 요소
    ok((await p.$$('.rp-sample img')).length === 2, tag('스토리북 미리보기 2쪽'));
    ok(!!(await p.$('.rp-book.rp-book--tilt.rp-book--thick img')), tag('상세 화면 표지 입체 효과'));
    await clickEl(p, 'a[href*="1-workbook"]');
    await p.waitForURL(/books\/1-workbook/, { timeout: 5000 }).catch(() => {});
    ok(/books\/1-workbook/.test(p.url()), tag('짝꿍 워크북 링크'));
    ok((await p.$$('.rp-sample img')).length === 2, tag('워크북 미리보기 2쪽'));
    await clickEl(p, 'a[href*="books-shelves"]');
    await p.waitForTimeout(1500);
    ok(!/books\/1-/.test(p.url()), tag('책 목록으로 돌아가기'));

    // 2-1. Book 2 상세 화면 (스토리북, 워크북)
    for (const [tab, slug, idx] of [['0', '2-storybook', '1'], ['1', '2-workbook', '1'], ['0', '3-storybook', '2'], ['1', '3-workbook', '2'], ['1', '4-workbook', '3'], ['0', '4-storybook', '3'], ['0', '5-storybook', '4'], ['1', '5-workbook', '4'], ['0', '6-storybook', '5'], ['1', '6-workbook', '5']]) {
      await open(p, page(''));
      await clickEl(p, `#books-shelves .rp-shelf-tab[data-s="${tab}"]`);
      await p.waitForTimeout(500);
      const P = `#books-shelves .rp-shelf-panel:not([style*="none"])`;
      for (let k = 0; k < Number(idx); k++) {
        await clickEl(p, `${P} .rp-cf-next`);
        await p.waitForTimeout(600);
      }
      await clickEl(p, `${P} .rp-cf-item[data-i="${idx}"]`);
      await p.waitForURL(new RegExp('books/' + slug), { timeout: 5000 }).catch(() => {});
      ok(new RegExp('books/' + slug).test(p.url()), tag('Book ' + slug + ' 상세 화면 열림'));
      ok(!!(await p.$('.rp-book--tilt img')), tag('Book ' + slug + ' 표지'));
    }

    // 3. 워크북 탭과 캡션 링크
    await open(p, page(''));
    await clickEl(p, '#books-shelves .rp-shelf-tab[data-s="1"]');
    await p.waitForTimeout(600);
    const spread = await p.evaluate(() => {
      const panel = [...document.querySelectorAll('#books-shelves .rp-shelf-panel')].find((x) => x.style.display !== 'none');
      const xs = [...panel.querySelectorAll('.rp-cf-item')].map((e) => Math.round(e.getBoundingClientRect().left));
      return new Set(xs).size;
    });
    ok(spread >= 4, tag('워크북 탭 책들이 겹치지 않고 펼쳐짐'));
    const cap = '#books-shelves .rp-shelf-panel:not([style*="none"]) .rp-cf-cap.is-on a';
    ok(!!(await p.$(cap)), tag('워크북 탭 캡션에 자세히 보기 링크'));
    await clickEl(p, cap);
    await p.waitForURL(/books\/1-workbook/, { timeout: 5000 }).catch(() => {});
    ok(/books\/1-workbook/.test(p.url()), tag('워크북 자세히 보기 링크'));

    // 4. 메인 화면 고정 요소
    await open(p, page(''));
    ok(!!(await p.$('#join img[src*="kakao-channel"]')), tag('가장 먼저 알려드리겠습니다 섹션 카카오 로고'));
    ok((await p.$$('#books-shelves .rp-cf-item > .rp-book')).length >= 12, tag('캐러셀 표지 입체 효과 (스토리북 6, 워크북 6)'));
    const vid = await p.evaluate(() => {
      const v = document.querySelector('#talk-video video');
      const first = document.querySelector('main > :not(script):not(style)');
      return v ? { muted: v.muted, loop: v.loop, inline: v.playsInline, playing: !v.paused, first: first && first.id } : null;
    });
    ok(!!vid && vid.muted && vid.loop && vid.inline && vid.playing, tag('첫 화면 대화 동영상 (자동 재생 중, 소리 없음, 반복)'));
    ok(!!vid && vid.first === 'talk-video', tag('동영상이 맨 첫 섹션'));
    ok(!(await p.$('#talk-video .rp-talk-sound')), tag('동영상 소리 버튼 없음'));
    ok(!!(await p.$('#talk-video .rp-talk-copy h1')), tag('첫 화면 영상 위 슬로건'));
    ok(!!(await p.$('#trial a.btn-primary[href*="pf.kakao"]')) && !!(await p.$('#talk-video a[href="#trial"]')), tag('무료체험 섹션 카카오 버튼, 첫 화면 화살표가 무료체험으로 연결'));
    ok(!(await p.$('#intro')), tag('영상 아래 소개 섹션 없음 (영상 위로 옮김)'));
    await p.waitForTimeout(1500);
    ok(!!(await p.$('#talk-video .rp-hero-chars-wrap.is-in img[src*="hero-characters-v2.webp"]')), tag('첫 화면 영상 위 움직이는 캐릭터 (새 캐릭터, 늦게 불러옴)'));
    ok(!(await p.$('#join img[srcset*="join-kids"], #join img[src*="join-kids"]')), tag('가입 섹션 사진 없음 (텍스트만)'));
    const navHrefs = await p.$$eval('header nav a', (as) => as.map((a) => a.getAttribute('href') || ''));
    for (const h of ['#difference', '#principle', '#tutors', '#program', '#books', '#faq'])
      ok(navHrefs.some((x) => x.endsWith(h)), tag('메뉴 ' + h));
    ok(!navHrefs.some((x) => x.endsWith('#notes')), tag('메뉴에 칼럼 없음'));
    const social = await p.$$eval('footer a[aria-label="Facebook"], footer a[aria-label="Instagram"], footer a[aria-label="Threads"]', (as) => as.map((x) => x.getAttribute('href') || ''));
    ok(social.length === 3 && social.every((h) => h.startsWith('https://')), tag('하단 SNS 3개 실제 주소로 연결'));
    ok((await p.$$('#program .rp-days > li')).length === 5 && (await p.$$('#program .rp-shots img')).length === 4, tag('프로그램 DAY 1~5 카드와 앱 화면 4장'));
    ok((await p.$eval('aw-sticky-cta', (e) => e.dataset.hideWhen || '')).includes('#trial'), tag('고정 버튼: 같은 버튼 섹션에서 숨김 설정'));
    ok(!(await p.$('#notes')), tag('칼럼 섹션 없음'));
    const aw = await p.evaluate(() => {
      const a = document.getElementById('why-we-wrote');
      const b = document.getElementById('books');
      const c = document.getElementById('books-shelves');
      return !!a && !!b && !!c && (b.compareDocumentPosition(a) & 4) > 0 && (a.compareDocumentPosition(c) & 4) > 0;
    });
    ok(aw, tag('저자 후기 섹션 (전이리더스 소개와 책 캐러셀 사이)'));
    ok(!!(await p.$('#why-we-wrote a.rp-aw-link[href*="blog.naver.com/soundfirst/224507150714"][target="_blank"]')), tag('저자 후기 블로그 링크'));
    for (const id of ['problem', 'origin', 'tutors', 'principle', 'program', 'books', 'books-shelves', 'faq', 'join'])
      ok(!!(await p.$('#' + id)), tag('섹션 #' + id));
    const clicked = await p.evaluate(() => {
      const b = [...document.querySelectorAll('[data-set-lang="ko"]')].find((e) => e.offsetParent !== null);
      if (b) b.click();
      return !!b;
    });
    await p.waitForTimeout(800);
    ok(clicked && (await p.getAttribute('html', 'data-lang')) === 'ko', tag('한국어 전환 버튼'));
    const sw = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    ok(sw <= 0, tag('가로 넘침 없음 (화면 폭에 맞음) ' + sw));
    ok(errs.length === 0, tag('스크립트 오류 없음 ' + (errs[0] || '')));
    await p.close();
  }
  await b.close();
  console.log(fails ? `\n${fails}개 실패` : '\n모두 통과');
  process.exit(fails ? 1 : 0);
})();
