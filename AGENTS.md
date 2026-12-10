# AstroWind Agent Instructions

## Project Overview

AstroWind is a free, open-source website template built with **Astro v7** and **Tailwind CSS v4**. It generates a fully static site optimized for performance, SEO, and accessibility.

**Stack:** Astro v7 | Tailwind CSS v4 | TypeScript 5.9 | MDX | Sharp

## Skills

Before implementing a project-specific task (disabling the blog, Open Graph images, base paths, CMS, deployments, header customisation…), check `.agents/skills/` for an existing skill and follow it.

## Quick Reference

| Command           | Purpose                             |
| ----------------- | ----------------------------------- |
| `npm run dev`     | Start dev server at localhost:4321  |
| `npm run build`   | Production build to `./dist/`       |
| `npm run preview` | Preview production build locally    |
| `npm run check`   | Run astro check + ESLint + Prettier |
| `npm run fix`     | Auto-fix ESLint + Prettier issues   |

**Node.js requirement:** >= 22.22.3

## Architecture

### Directory Structure

```
src/
  assets/styles/tailwind.css   # Tailwind v4 config (themes, utilities, plugins)
  components/
    common/        # Shared: Image, Metadata, Analytics, ToggleTheme
    ui/            # Primitives: Button, Form, Headline, Timeline, WidgetWrapper
    widgets/       # Page sections: Hero, Features, Bento, Pricing, Comparison, FAQs, Team, Gallery…
    blog/          # Blog: SinglePost, List, Pagination, Tags
    CustomStyles.astro  # CSS variables for colors and fonts
  content.config.ts    # Content Collections schema (Astro 5+ location)
  data/post/           # Blog posts (.md, .mdx)
  layouts/             # Layout.astro, PageLayout.astro, MarkdownLayout.astro
  pages/               # File-based routing
  utils/               # blog.ts, images.ts, permalinks.ts, frontmatter.ts
  config.yaml          # Site configuration (loaded as virtual module)
  navigation.ts        # Navigation structure
  types.d.ts           # TypeScript type definitions
vendor/integration/    # Custom Astro integration for config loading
```

### Path Aliases

Use `~/` to import from `src/`:

```typescript
import Image from '~/components/common/Image.astro';
import { SITE } from 'astrowind:config';
```

### Configuration System

Site config lives in `src/config.yaml` and is loaded as a Vite virtual module `astrowind:config` by the custom integration in `vendor/integration/`. Exports: `SITE`, `I18N`, `METADATA`, `APP_BLOG`, `UI`, `ANALYTICS`.

## Tailwind CSS v4

Configuration is CSS-first in `src/assets/styles/tailwind.css`:

- **Theme tokens:** `@theme { --color-primary: var(--aw-color-primary); ... }`
- **Custom utilities:** `@utility bg-page { ... }`
- **Dark mode:** Class-based via `@variant dark (&:where(.dark, .dark *))`
- **Plugins:** `@plugin "@tailwindcss/typography"`
- **Custom variant:** `@custom-variant intersect (&:not([no-intersect]))`

CSS variables for colors/fonts are defined in `src/components/CustomStyles.astro` with light/dark theme variants.

The Vite plugin `@tailwindcss/vite` is configured in `astro.config.ts` (not as an Astro integration).

### Class Merging

Components use `twMerge` from `tailwind-merge` v3 for conditional class composition.

## Content Collections

Defined in `src/content.config.ts` using Astro's Content Layer API with `glob()` loader. Posts are in `src/data/post/` as `.md` or `.mdx` files.

Post frontmatter: `title` (required), `publishDate`, `updateDate`, `draft`, `excerpt`, `image`, `category`, `tags`, `author`, `metadata`.

## Component Patterns

- Props extend interfaces from `~/types`
- Use `class:list` for conditional classes
- Use `twMerge()` when accepting className overrides
- Use named slots for layout composition
- Widget components accept standardized props (see `~/types`)

## Image Handling

`src/components/common/Image.astro` supports:

- Local images via `astro:assets` (optimized by Sharp)
- Remote images via Unpic CDN
- Allowed domains (for providers Unpic can't detect, processed by Sharp): `cdn.pixabay.com`

Hero images use `loading="eager"` and `fetchpriority="high"`.

## Fonts

Fonts are handled by Astro's native **Fonts API**, configured in `astro.config.ts` under the `fonts` key (provider, family, `cssVariable`) and injected via the `<Font />` component in `src/layouts/Layout.astro`. Astro self-hosts, subsets, preloads, and generates metric-adjusted fallbacks. To change the typeface, edit the `fonts` entry and point `--aw-font-*` in `CustomStyles.astro` at the new `cssVariable`.

## Reading Penguins 비공개 미리보기 배포 (2026-12-06)

* `astrowind-redesign` 브랜치는 Cloudflare Pages(프로젝트 `reading-penguins-website`, 주소 https://reading-penguins-website.pages.dev)로 비공개 미리보기에 자동 배포합니다. 무료 요금제 월 500회 빌드. `main`은 readingpenguins.com의 "준비 중" 한 페이지입니다.
* Netlify(readingpenguins-preview.netlify.app)는 무료 크레딧 소진으로 2026-12-06 이후 배포가 멈춘 상태이며 더 쓰지 않습니다.
* 미리보기 기간에는 검색 노출을 막습니다: `src/config.yaml` robots index·follow false, `public/robots.txt` Disallow /, `public/_headers`(Cloudflare Pages도 적용)와 `netlify.toml`의 `X-Robots-Tag: noindex, nofollow`.
* 공개 배포를 승인받으면 이 네 곳을 되돌립니다.

## Reading Penguins Protected Features (DK 확정, 고정 규칙)

아래 기능은 완성되어 고정되었습니다. 새 수정이 이 기능을 바꾸거나 깨뜨리면 안 됩니다. 바꿔야 할 때는 먼저 DK 승인을 받습니다.

* 책 캐러셀 (`index.astro` `setupShelf`): 스토리북/워크북 탭, 옆 책 클릭은 가운데로만 이동, 가운데 책 클릭은 상세 화면으로 이동, 화살표·점·스와이프, 캡션의 "자세히 보기" 링크. 마우스를 올렸을 때 책이 움직이게 하지 않습니다 (움직이는 책 위에서 클릭이 엇나가 이동이 안 되던 문제, 2026-12-05 수정).
* 페이지 사이 링크(`/books/...`, `/#books-shelves`)에는 `data-astro-reload`를 붙여 Astro 화면 전환 기능을 거치지 않게 합니다.
* Book 1 상세 화면 (`/books/1-storybook`, `/books/1-workbook`, `BookDetail.astro`): 미리보기 각 2쪽(워터마크, 저해상도), 짝꿍 책 링크, 책 목록으로 돌아가기.
* 언어 전환: 영어 기본, 한국 접속 시 5초 뒤 한국어로 바뀜, 한국어/EN 버튼.
* 맨 첫 섹션 대화 동영상 (`#talk-video`, `/video/hero-talk.mp4`, 포스터 `/video/hero-talk-poster.jpg`): 소리 트랙 없이 자동 반복 재생(소리 켜기 버튼 두지 않음, DK 결정). 자동 재생이 막힌 기기에서는 재생 버튼이 보여도 그대로 둠 (WebP 대체는 화질 저하로 DK가 되돌림, 2026-12-06). 2026-12-08 DK 결정: 기존 슬로건 섹션(`#intro`)을 없애고 그 문구(LISTEN · THINK · SPEAK, 슬로건, 부제)를 영상 위(`.rp-talk-copy`)로 옮김. 2026-12-09 DK 결정: 카카오 버튼과 왜 리딩펭귄인가 버튼은 영상 바로 아래 두 번째 자리 새 무료체험 섹션(`#trial`, 제목 무료체험, 문장 "2027년 1월 무료체험 안내를 카카오톡 채널로 보내드립니다.")으로 옮기고, 첫 화면 아래 화살표는 `#trial`로 이동. 무료체험 섹션의 왜 리딩펭귄인가 버튼은 학습 원리 섹션(`#principle`)으로 연결. 캐릭터(`/video/hero-characters-v2.webp`, DK의 새 캐릭터 영상 깜빡·깜빡·웃음을 투명 움직이는 그림으로 변환, 눈 흰자와 레베카 배 투명 구멍 보정, 6fps 경량 1.6MB): PC는 영상 속 태블릿 위 오른쪽 아래, 휴대폰은 제목 바로 위 오른쪽. 발밑 그림자와 영상 톤 맞춤 필터 유지. 용량이 커서 페이지가 다 뜬 뒤 `data-src`로 불러오고 서서히 나타남. 휴대폰 첫 화면은 아이 얼굴이 가리지 않게 글을 아래 3분의 1에 두고 LISTEN · THINK · SPEAK는 휴대폰에서 숨김 (2026-12-08 DK 확인).
* 2026-12-09 DK 결정: 프로그램 섹션(태그라인 프로그램(TR APP))은 2026-12-10 DK 결정으로 DAY 1~5 글 카드(`.rp-days`, PC 5열, 각 카드 맨 아래 목표)와 그 아래 앱 화면 4장 줄(`.rp-shots`)로 구성. 휴대폰 하단 고정 카카오 버튼은 무료체험·가장 먼저 알려드리겠습니다 섹션·푸터가 보일 때 숨김(`hideWhen`). 하단 SNS는 실제 주소(facebook.com/readingpenguins, instagram.com/reading.penguins, threads.net/@reading.penguins). 섹션 기본 위아래 여백은 PC 64px.
* 가장 먼저 알려드리겠습니다 섹션의 카카오톡 채널 로고(`/images/kakao-channel.png`).
* 저자 후기 섹션 (`#why-we-wrote`, 2026-12-06 DK 승인 문안 그대로): 전이리더스 소개 띠와 책 캐러셀 사이. 사이트 공통 레이아웃을 쓰지 않고 크림색 바탕, 640px 좁은 단, 왼쪽 정렬, 제목 21/25px, 본문 Noto Serif KR(15/16px, 줄간격 1.85, 문단 간격 1.2줄), 영어 대사 Literata 이탤릭(16/18px) + 한국어 풀이 13px, 마지막 문단 아래 블로그 글 링크(`BLOG_POST_WHY`, 새 창, 문구 "전이리더스 제작 스토리 →"), 끝에 발자국 아이콘. 문안 변경 금지.
* 책 표지 입체감 (`.rp-book`, CustomStyles): 책등 접힘선, 종이 두께(스토리북 `--thick` 6겹, 워크북 `--thin` 3겹), 광택, 두 겹 그림자. 캐러셀·상세 화면·짝꿍 썸네일에 적용, 상세 화면 큰 표지는 `--tilt`로 살짝 비스듬히. 새 표지도 같은 감싸개를 씁니다.
* 메뉴 (`navigation.ts`, 2026-12-05 DK 확정): 리딩펭귄이란 · 학습 원리 · 튜터 · 프로그램 · 전이리더스 · 자주 묻는 질문. 칼럼은 메뉴와 페이지에 두지 않고 네이버 블로그(`NAVER_BLOG`)로 연결합니다.
* 모바일 화면 맞춤 (2026-12-07): 페이지가 화면 폭보다 넓어지면 안 됩니다. `html, body { overflow-x: clip }` (CustomStyles)으로 캐러셀 옆 책 등이 가로 스크롤을 만들지 않게 막습니다. 회귀 테스트 "가로 넘침 없음".
* 가장 먼저 알려드리겠습니다 섹션은 사진 없이 텍스트(카카오 로고, 제목, 안내 문장, 버튼)만 둡니다 (2026-12-06 DK 결정).

**수정 후 시안을 올리기 전에 반드시 회귀 테스트를 돌립니다.** 하나라도 실패하면 올리지 않고 먼저 고칩니다.

```
npm run build
node scripts/regression.cjs <미리보기 또는 preview 서버 주소>
```

새 기능이 확정되면 이 목록과 `scripts/regression.cjs`에 검사 항목을 추가합니다.

## Reading Penguins Typography (DK 확정, 고정 규칙)

같은 종류의 글을 새로 만들 때 아래 크기를 그대로 씁니다. 바꾸려면 DK 승인이 필요합니다.

| 용도 | 휴대폰 | 데스크톱 | Tailwind 클래스 | 적용 위치 |
|---|---|---|---|---|
| 줄거리·소개 문단 (어두운 배경 위 설명 본문) | 15px | 16px | `text-[15px] md:text-base leading-relaxed` | `BookDetail.astro` 줄거리, 워크북 소개 |
| 영어 원문 인용 (이탤릭 세리프 발췌) | 16px | 18px | `font-heading italic text-base md:text-lg` | `BookDetail.astro` 원문 맛보기 |

* 2026-12-05 확정. 이전 값(줄거리 16/18px, 원문 인용 20/24px)은 크다고 판단되어 줄였습니다.
* 새 책 상세 화면, 소개 문단, 영어 발췌는 이 규칙을 따릅니다. 별도 컴포넌트를 만들 때도 같은 클래스를 씁니다.

## Third-party Scripts (Partytown)

`@astrojs/partytown` is wired as an **opt-in** in `astro.config.ts`, gated behind `const hasExternalScripts = false`. Set it to `true` to offload third-party scripts (e.g. Google Analytics via `analytics.vendors.googleAnalytics.partytown`) to a web worker. It is disabled by default so the base template ships no external scripts.

## Content Security Policy

Astro's native CSP is intentionally **not** enabled in this version: it is incompatible with `<ClientRouter />` view transitions (shipped on by default) and would break the arbitrary third-party scripts a template user typically adds. CSP is deferred to AstroWind v2, where the component model (and optional SSR) make it clean and opt-in.

## Verification Checklist

After changes, always verify:

1. `npm run build` succeeds
2. `npm run check` passes (astro check + ESLint + Prettier)
3. Visual check in browser: homepage, blog, dark mode, mobile menu
4. Structured data describes the site it is on: the `WebSite` / `Organization` block in `src/pages/index.astro` is built only from `config.yaml`; anything you add there must be true for your site
