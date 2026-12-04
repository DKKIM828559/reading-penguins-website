import { getPermalink } from './utils/permalinks';

export const KAKAO_CHANNEL = 'https://pf.kakao.com/_lxoiiX';

export const headerData = {
  links: [
    { text: '왜 리딩펭귄', href: getPermalink('/#problem') },
    { text: '프로그램', href: getPermalink('/#program') },
    { text: '콘텐츠', href: getPermalink('/#books') },
    { text: '튜터', href: getPermalink('/#tutors') },
    { text: '자주 묻는 질문', href: getPermalink('/#faq') },
  ],
  actions: [{ text: '카카오톡 채널 추가', href: KAKAO_CHANNEL, target: '_blank' }],
};

export const footerData = {
  links: [
    {
      title: '리딩펭귄',
      links: [
        { text: '왜 리딩펭귄', href: getPermalink('/#problem') },
        { text: '프로그램', href: getPermalink('/#program') },
        { text: '콘텐츠', href: getPermalink('/#books') },
        { text: '튜터', href: getPermalink('/#tutors') },
      ],
    },
    {
      title: '안내',
      links: [
        { text: '자주 묻는 질문', href: getPermalink('/#faq') },
        { text: '카카오톡 문의', href: KAKAO_CHANNEL },
      ],
    },
  ],
  secondaryLinks: [],
  socialLinks: [],
  footNote: `© 2026 리딩펭귄 Reading Penguins. All rights reserved.`,
};
