(() => {
  const copy = {
    ko: ['독일어로 휴식, 쉼, 멈춤. 쉬면서 머무르는 곳.', '언어를 선택하세요'],
    en: ['From the German word for rest, a break, a pause. A place to slow down and stay.', 'Choose your language'],
    ja: ['ドイツ語で「休息・ひと休み・立ち止まること」。ゆっくり滞在する場所。', '言語を選択してください'],
    'zh-cn': ['源自德语，意为休息、停歇、暂停。一个慢下来好好停留的地方。', '选择语言'],
  };
  const [language, ...subtags] = (navigator.language || 'en').toLowerCase().split('-');
  const traditionalChinese = ['hant', 'tw', 'hk', 'mo', 'cht'].some(tag => subtags.includes(tag));
  let preferred = 'en';
  if (language === 'ko' || language === 'ja') preferred = language;
  if (language === 'zh' && !traditionalChinese) preferred = 'zh-cn';

  const menu = document.querySelector('.mobile-welcome-languages');
  const links = [...menu.querySelectorAll('a[data-site-language]')];
  const params = new URLSearchParams(location.search);
  const showChoices = params.get('choose') === '1';
  params.delete('choose');

  for (const link of links) {
    const selected = link.dataset.siteLanguage === preferred;
    const destination = new URL(link.href);
    for (const [name, value] of params) {
      if (!destination.searchParams.has(name)) destination.searchParams.append(name, value);
    }
    destination.hash = location.hash;
    link.href = destination.href;
    if (selected && !showChoices) {
      location.replace(destination.href);
      return;
    }
    link.classList.toggle('preferred', selected);
  }

  const [meaning, prompt] = copy[preferred];
  document.documentElement.lang = preferred === 'zh-cn' ? 'zh-Hans' : preferred;
  document.querySelector('.mobile-welcome-meaning').textContent = meaning;
  document.querySelector('.mobile-welcome-choose').textContent = prompt;
  menu.setAttribute('aria-label', prompt);
  document.title = document.title.replace(/ · .*$/, ' · ' + prompt);
})();
