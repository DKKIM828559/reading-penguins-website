import { getPermalink } from './utils/permalinks';
import { t } from './utils/i18n';

export const KAKAO_CHANNEL = 'https://pf.kakao.com/_lxoiiX';

export const headerData = {
  links: [
    { text: t('왜 리딩펭귄', 'Why us'), href: getPermalink('/#problem') },
    { text: t('튜터', 'Tutors'), href: getPermalink('/#tutors') },
    { text: t('프로그램', 'Program'), href: getPermalink('/#program') },
    { text: t('콘텐츠', 'Content'), href: getPermalink('/#books') },
    { text: t('칼럼', 'Column'), href: getPermalink('/#notes') },
    { text: t('자주 묻는 질문', 'FAQ'), href: getPermalink('/#faq') },
  ],
  actions: [{ text: t('카카오톡 채널 추가', 'KakaoTalk'), href: KAKAO_CHANNEL, target: '_blank' }],
};

export const footerData = {
  links: [
    {
      title: t('리딩펭귄', 'Reading Penguins'),
      links: [
        { text: t('왜 리딩펭귄', 'Why us'), href: getPermalink('/#problem') },
        { text: t('프로그램', 'Program'), href: getPermalink('/#program') },
        { text: t('콘텐츠', 'Content'), href: getPermalink('/#books') },
        { text: t('튜터', 'Tutors'), href: getPermalink('/#tutors') },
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
    { ariaLabel: 'Facebook', icon: 'tabler:brand-facebook', href: '#' },
    { ariaLabel: 'Instagram', icon: 'tabler:brand-instagram', href: '#' },
    { ariaLabel: 'Naver Blog', text: '<svg viewBox="0 0 24 24" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M9 16V8l6 8V8"/></svg>', href: '#' },
    { ariaLabel: 'Threads', icon: 'tabler:brand-threads', href: '#' },
  ],
  footNote: `© 2026 리딩펭귄 Reading Penguins. All rights reserved.`,
};
