import { getPermalink } from './utils/permalinks';
import { t } from './utils/i18n';

export const KAKAO_CHANNEL = 'https://pf.kakao.com/_lxoiiX';
// 네이버 블로그 주소 (확정되면 교체)
export const NAVER_BLOG = 'https://blog.naver.com/soundfirst';
// 저자 후기 섹션에서 연결하는 블로그 글: 읽힐 영어책은 많지만…
export const BLOG_POST_WHY = 'https://blog.naver.com/soundfirst/224507150714';

export const headerData = {
  links: [
    { text: t('리딩펭귄이란', 'About'), href: getPermalink('/#difference') },
    { text: t('학습 원리', 'Method'), href: getPermalink('/#principle') },
    { text: t('튜터', 'Tutors'), href: getPermalink('/#tutors') },
    { text: t('프로그램', 'Program'), href: getPermalink('/#program') },
    { text: t('전이리더스', 'Transitional Readers'), href: getPermalink('/#books') },
    { text: t('자주 묻는 질문', 'FAQ'), href: getPermalink('/#faq') },
  ],
  actions: [{ text: t('카카오톡 채널 추가', 'KakaoTalk'), href: KAKAO_CHANNEL, target: '_blank' }],
};

export const footerData = {
  links: [
    {
      title: t('리딩펭귄', 'Reading Penguins'),
      links: [
        { text: t('리딩펭귄이란', 'About'), href: getPermalink('/#difference') },
        { text: t('학습 원리', 'Method'), href: getPermalink('/#principle') },
        { text: t('튜터', 'Tutors'), href: getPermalink('/#tutors') },
        { text: t('프로그램', 'Program'), href: getPermalink('/#program') },
        { text: t('전이리더스', 'Transitional Readers'), href: getPermalink('/#books') },
      ],
    },
    {
      title: t('안내', 'Info'),
      links: [
        { text: t('자주 묻는 질문', 'FAQ'), href: getPermalink('/#faq') },
        { text: t('카카오톡 문의', 'Contact on KakaoTalk'), href: KAKAO_CHANNEL },
      ],
    },
  ],
  secondaryLinks: [],
  // 링크 주소는 계정이 정해지면 채웁니다 (지금은 자리만)
  socialLinks: [
    { ariaLabel: 'Facebook', icon: 'tabler:brand-facebook', href: 'https://www.facebook.com/readingpenguins' },
    { ariaLabel: 'Instagram', icon: 'tabler:brand-instagram', href: 'https://www.instagram.com/reading.penguins' },
    { ariaLabel: 'Naver Blog', text: '<svg viewBox="0 0 24 24" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M9 16V8l6 8V8"/></svg>', href: NAVER_BLOG },
    { ariaLabel: 'Threads', icon: 'tabler:brand-threads', href: 'https://www.threads.net/@reading.penguins' },
  ],
  footNote: `© 2026 리딩펭귄 Reading Penguins. All rights reserved.`,
};
