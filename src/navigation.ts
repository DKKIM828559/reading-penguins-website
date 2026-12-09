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
    { ariaLabel: 'Facebook', icon: 'logos:facebook', href: 'https://www.facebook.com/readingpenguins' },
    { ariaLabel: 'Instagram', text: '<svg viewBox="0 0 24 24" class="w-5 h-5" aria-hidden="true"><defs><radialGradient id="rpIgGrad" cx="30%" cy="107%" r="150%"><stop offset="0" stop-color="#fdf497"/><stop offset="0.05" stop-color="#fdf497"/><stop offset="0.45" stop-color="#fd5949"/><stop offset="0.6" stop-color="#d6249f"/><stop offset="0.9" stop-color="#285AEB"/></radialGradient></defs><rect width="24" height="24" rx="6" fill="url(#rpIgGrad)"/><rect x="5.5" y="5.5" width="13" height="13" rx="4" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="12" cy="12" r="3.2" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="16.3" cy="7.7" r="1" fill="#fff"/></svg>', href: 'https://www.instagram.com/reading.penguins' },
    { ariaLabel: 'Naver Blog', text: '<svg viewBox="0 0 24 24" class="w-5 h-5" aria-hidden="true"><rect width="24" height="24" rx="5" fill="#03C75A"/><path d="M7.5 6.5h3.1l2.9 4.3V6.5h3v11h-3.1l-2.9-4.3v4.3h-3z" fill="#fff"/></svg>', href: NAVER_BLOG },
    { ariaLabel: 'Threads', icon: 'logos:threads-icon', href: 'https://www.threads.net/@reading.penguins' },
  ],
  footNote: `© 2026 리딩펭귄 Reading Penguins. All rights reserved.`,
};
