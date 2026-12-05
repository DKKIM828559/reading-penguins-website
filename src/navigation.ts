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
  socialLinks: [],
  footNote: `© 2026 리딩펭귄 Reading Penguins. All rights reserved.`,
};
