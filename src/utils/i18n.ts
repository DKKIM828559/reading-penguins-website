/**
 * Bilingual text. Both languages are kept in the HTML (search engines read both);
 * CSS shows one of them based on <html data-lang>. English is the default.
 */
export const t = (ko: string, en: string): string =>
  `<span class="t"><span class="t-en" lang="en">${en}</span><span class="t-ko" lang="ko">${ko}</span></span>`;

/** Korean part only, for structured data. */
export const koOnly = (html: string): string =>
  html.replace(/<span class="t-en" lang="en">[\s\S]*?<\/span><span class="t-ko"/g, '<span class="t-ko"');
