export function renderLanguageMenu(languages, current, href) {
  const links = languages.map((language) => {
    const active = language.key === current.key ? ' aria-current="page"' : '';
    return `          <a href="${href(language.key)}" lang="${language.tag}" hreflang="${language.tag}"${active}>
            <span class="language-flag" aria-hidden="true">${language.flag}</span>
            <span>${language.name}</span>
          </a>`;
  }).join('\n');
  return `<details class="language-menu">
        <summary aria-label="${current.selectLanguage} · ${current.name}">
          <span class="language-flag" aria-hidden="true">${current.flag}</span>
          <span>${current.name}</span>
        </summary>
        <nav class="language-options" aria-label="${current.selectLanguage}">
${links}
        </nav>
      </details>`;
}
