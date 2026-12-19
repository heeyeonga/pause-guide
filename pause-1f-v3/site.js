document.addEventListener('click', (event) => {
  const languageLink = event.target.closest('a[data-site-language]');
  if (!languageLink) return;
  try { localStorage.setItem('pause-1f-language', languageLink.dataset.siteLanguage); } catch (_) {}
});

// Keep the existing guide content, but make its entry points match guest tasks.
// This enhancement leaves the original links available if JavaScript is disabled.
const guideLabels = {
  ko: {
    browse: '전체 안내', languageHome: '언어 선택', before: '체크인 전', during: '체크인 후', departure: '체크아웃',
    luggageShort: '짐 보관',
    mobileTagline: '쉬면서 머무는 곳', checkoutFact: '체크아웃',
    address: '주소·지도', transport: '지하철·도보', airport: '공항 교통', parking: '주차',
    luggage: '체크인 전 짐', checkin: '셀프 체크인', wifi: '와이파이',
    facilities: '냉난방·가전', delivery: '음식 배달 가이드', waste: '쓰레기 배출',
    rooms: '방 사진', checkout: '퇴실 안내', help: '호스트 연락',
    wifiLead: '먼저 5 GHz에 연결하세요. 신호가 약하면 2.4 GHz를 선택하세요.',
    wifiPrimary: '먼저 연결 · 5 GHz', wifiFallback: '신호가 약할 때 · 2.4 GHz',
    parkingAllDay: '24시간 운영', parkingWeekday: '평일 주간 운영',
  },
  en: {
    browse: 'Full guide', languageHome: 'Language', before: 'Before check-in', during: 'After check-in', departure: 'Check-out',
    luggageShort: 'Luggage',
    mobileTagline: 'A place to pause and stay', checkoutFact: 'Check-out',
    address: 'Address & maps', transport: 'Subway & walk', airport: 'Airport route', parking: 'Parking',
    luggage: 'Early bag drop', checkin: 'Self check-in', wifi: 'Wi-Fi',
    facilities: 'Facilities', delivery: 'Food delivery guide', waste: 'Waste',
    rooms: 'Room photos', checkout: 'Check-out guide', help: 'Host contact',
    wifiLead: 'Try 5 GHz first. If the signal is weak, choose 2.4 GHz.',
    wifiPrimary: 'Try first · 5 GHz', wifiFallback: 'Weak signal · 2.4 GHz',
    parkingAllDay: 'Open 24 hours', parkingWeekday: 'Weekdays, daytime',
  },
  ja: {
    browse: '案内一覧', languageHome: '言語選択', before: 'チェックイン前', during: 'チェックイン後', departure: 'チェックアウト',
    luggageShort: '荷物預かり',
    mobileTagline: '休みながら滞在する場所', checkoutFact: 'チェックアウト',
    address: '住所・地図', transport: '地下鉄・徒歩', airport: '空港アクセス', parking: '駐車場',
    luggage: 'チェックイン前の荷物', checkin: 'チェックイン', wifi: 'Wi-Fi',
    facilities: '設備・家電', delivery: '出前ガイド', waste: 'ゴミ出し',
    rooms: '部屋の写真', checkout: '退室案内', help: 'ホストに連絡',
    wifiLead: 'まず5 GHzに接続してください。電波が弱い場合は2.4 GHzを選んでください。',
    wifiPrimary: 'まず接続 · 5 GHz', wifiFallback: '電波が弱い時 · 2.4 GHz',
    parkingAllDay: '24時間営業', parkingWeekday: '平日の日中',
  },
  zh: {
    browse: '完整指南', languageHome: '选择语言', before: '入住前', during: '入住后', departure: '退房',
    luggageShort: '行李寄存',
    mobileTagline: '放慢脚步，安心停留', checkoutFact: '退房',
    address: '地址·地图', transport: '地铁·步行', airport: '机场交通', parking: '停车',
    luggage: '入住前行李', checkin: '自助入住', wifi: 'Wi-Fi',
    facilities: '空调·家电', delivery: '外卖指南', waste: '垃圾分类',
    rooms: '房间照片', checkout: '退房指南', help: '联系房东',
    wifiLead: '先连接5 GHz。信号较弱时，请改用2.4 GHz。',
    wifiPrimary: '优先连接 · 5 GHz', wifiFallback: '信号较弱时 · 2.4 GHz',
    parkingAllDay: '24小时开放', parkingWeekday: '工作日白天',
  },
};

// Show the brand and language choice at the shared mobile address.
const welcomeLanguage = (() => {
  let saved;
  try { saved = localStorage.getItem('pause-1f-language'); } catch (_) {}
  if (['ko', 'en', 'ja', 'zh-cn'].includes(saved)) return saved;
  const device = (navigator.language || 'en').toLowerCase().split('-')[0];
  return device === 'zh' ? 'zh-cn' : ['ko', 'en', 'ja'].includes(device) ? device : 'en';
})();
const welcomeCopy = {
  ko: { meaning: '독일어로 휴식, 쉼, 멈춤. 쉬면서 머무르는 곳.', choose: '언어를 선택하세요' },
  en: { meaning: 'From the German word for rest, a break, a pause. A place to slow down and stay.', choose: 'Choose your language' },
  ja: { meaning: 'ドイツ語で「休息・ひと休み・立ち止まること」。ゆっくり滞在する場所。', choose: '言語を選択してください' },
  'zh-cn': { meaning: '源自德语，意为休息、停歇、暂停。一个慢下来好好停留的地方。', choose: '选择语言' },
};
// The shared address always opens the language choice; explicit language URLs open the guide.
if (window.matchMedia('(max-width:600px)').matches && location.pathname.endsWith('/') && !location.hash) {
  const welcome = document.createElement('section');
  welcome.className = 'mobile-welcome';
  welcome.setAttribute('role', 'dialog');
  welcome.setAttribute('aria-modal', 'true');
  welcome.setAttribute('aria-labelledby', 'welcome-title');

  const photo = document.createElement('div');
  photo.className = 'mobile-welcome-photo';
  const image = document.createElement('img');
  image.src = 'assets/hero.webp';
  image.alt = '';
  photo.append(image);

  const panel = document.createElement('div');
  panel.className = 'mobile-welcome-panel';
  const eyebrow = document.createElement('p');
  eyebrow.className = 'mobile-welcome-eyebrow';
  eyebrow.textContent = 'PRIVATE STAY  ·  DONGDAEMUN';
  const title = document.createElement('h1');
  title.id = 'welcome-title';
  title.tabIndex = -1;
  title.textContent = 'PAUSE';
  const name = document.createElement('p');
  name.className = 'mobile-welcome-name';
  name.textContent = '파우제 1F';
  const meaning = document.createElement('p');
  meaning.className = 'mobile-welcome-meaning';
  meaning.textContent = welcomeCopy[welcomeLanguage].meaning;
  const choose = document.createElement('p');
  choose.className = 'mobile-welcome-choose';
  choose.textContent = welcomeCopy[welcomeLanguage].choose;
  const choices = document.createElement('nav');
  choices.className = 'mobile-welcome-languages';
  choices.setAttribute('aria-label', choose.textContent);
  const pages = [['ko', '한국어', 'index.html'], ['en', 'English', 'en.html'], ['ja', '日本語', 'ja.html'], ['zh-cn', '简体中文', 'zh-cn.html']];
  pages.forEach(([language, label, href]) => {
    const link = document.createElement('a');
    link.href = href + location.search;
    link.lang = language === 'zh-cn' ? 'zh-Hans' : language;
    link.dataset.siteLanguage = language;
    link.textContent = label;
    if (language === welcomeLanguage) link.classList.add('preferred');
    link.addEventListener('click', (event) => {
      try {
        localStorage.setItem('pause-1f-welcome-seen', '1');
        localStorage.setItem('pause-1f-language', language);
      } catch (_) {}
      if (location.pathname.endsWith('/' + href)) {
        event.preventDefault();
        welcome.remove();
        document.body.classList.remove('welcome-open');
        document.querySelector('.site-header')?.removeAttribute('inert');
        document.querySelector('main')?.removeAttribute('inert');
        document.querySelector('footer')?.removeAttribute('inert');
        document.querySelector('.quick-group a')?.focus();
      }
    });
    choices.append(link);
  });
  panel.append(eyebrow, title, name, meaning, choose, choices);
  welcome.append(photo, panel);
  document.body.prepend(welcome);
  document.body.classList.add('welcome-open');
  document.querySelector('.site-header')?.setAttribute('inert', '');
  document.querySelector('main')?.setAttribute('inert', '');
  document.querySelector('footer')?.setAttribute('inert', '');
  title.focus();
}

const guideIndex = document.querySelector('.quick-index');
if (guideIndex) {
  const language = document.documentElement.lang.toLowerCase();
  const labels = guideLabels[language.startsWith('zh') ? 'zh' : language] || guideLabels.en;
  const groups = [
    ['before', [['address', 'address'], ['transport', 'transport'], ['airport', 'airport'], ['parking', 'parking'], ['luggage', 'luggage'], ['checkin', 'checkin']]],
    ['during', [['wifi', 'wifi'], ['facilities', 'facilities'], ['delivery', 'delivery'], ['waste', 'waste'], ['rooms', 'rooms'], ['help', 'help']]],
    ['departure', [['checkout', 'checkout']]],
  ];
  const fragment = document.createDocumentFragment();
  groups.forEach(([groupKey, links], index) => {
    const group = document.createElement('div');
    group.className = 'quick-group';
    const heading = document.createElement('h3');
    const number = document.createElement('span');
    number.textContent = String(index + 1).padStart(2, '0');
    heading.append(number, document.createTextNode(labels[groupKey]));
    group.append(heading);
    links.forEach(([target, labelKey]) => {
      const link = document.createElement('a');
      link.href = `#${target}`;
      const label = document.createElement('span');
      label.textContent = labels[labelKey];
      const arrow = document.createElement('b');
      arrow.setAttribute('aria-hidden', 'true');
      arrow.textContent = '↗';
      link.append(label, arrow);
      group.append(link);
    });
    fragment.append(group);
  });
  guideIndex.replaceChildren(fragment);
  document.querySelector('.parking-summary')?.setAttribute('id', 'parking');
  document.querySelector('.more-guide')?.setAttribute('id', 'help');
  const browseLink = document.querySelector('.hero-primary');
  if (browseLink) {
    browseLink.href = '#essentials';
    browseLink.firstChild.textContent = `${labels.browse} `;
  }
  const headerLink = document.querySelector('.nav-guide');
  if (headerLink) {
    const mobile = window.matchMedia('(max-width:600px)');
    const arrow = headerLink.querySelector('span');
    const updateHeaderLink = () => {
      headerLink.href = mobile.matches ? `./${location.search}` : '#essentials';
      headerLink.firstChild.textContent = mobile.matches ? `← ${labels.languageHome}` : `${labels.browse} `;
      if (arrow) arrow.hidden = mobile.matches;
    };
    mobile.addEventListener('change', updateHeaderLink);
    updateHeaderLink();
  }
  const heroPanel = document.querySelector('.hero-panel');
  const heroAddress = heroPanel?.querySelector('.hero-mobile-address');
  if (heroPanel && heroAddress) {
    const tagline = document.createElement('p');
    tagline.className = 'hero-mobile-tagline';
    tagline.textContent = labels.mobileTagline;
    heroAddress.before(tagline);
    const checkoutFact = heroPanel.querySelector('.hero-mobile-facts>div:last-child');
    if (checkoutFact) {
      checkoutFact.querySelector('dt').textContent = labels.checkoutFact;
      checkoutFact.querySelector('dd').textContent = '11:00';
    }
  }
  const wifiIntro = document.querySelector('#wifi .section-heading p');
  if (wifiIntro) wifiIntro.textContent = labels.wifiLead;
  const wifiNames = document.querySelectorAll('.wifi-info .copy-label');
  if (wifiNames.length >= 2) {
    wifiNames[0].textContent = labels.wifiPrimary;
    wifiNames[1].textContent = labels.wifiFallback;
  }
  const parkingList = document.querySelector('.parking-summary ul');
  if (parkingList) {
    const allDay = parkingList.querySelector('a[href*="1700591572"]')?.closest('li');
    const weekday = parkingList.querySelector('a[href*="36003346"]')?.closest('li');
    if (allDay && weekday) {
      parkingList.prepend(allDay);
      const parkingCaution = parkingList.previousElementSibling;
      if (parkingCaution?.tagName === 'P') parkingList.after(parkingCaution);
      for (const [item, caption] of [[allDay, labels.parkingAllDay], [weekday, labels.parkingWeekday]]) {
        const timing = document.createElement('strong');
        timing.className = 'parking-type';
        timing.textContent = caption;
        item.querySelector('a')?.prepend(timing);
      }
    }
  }
}

for (const button of document.querySelectorAll('.wifi-info .copy-button, .delivery-app-address .copy-button')) button.hidden = false;

document.addEventListener('click', async (event) => {
  const button = event.target.closest('.copy-button');
  if (!button) return;

  const original = button.innerHTML;
  const isHeroAddress = Boolean(button.closest('.hero-mobile-address'));
  const value = button.dataset.copy || button.closest('.copy-field')?.querySelector('.copy-value')?.textContent?.trim();
  if (!value) return;
  const section = button.closest('.address-block, .hero-panel, .wifi-info, .delivery-app-address');
  const status = section?.querySelector('.copy-status, .hero-copy-status');

  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(value);
    } else {
      const field = document.createElement('textarea');
      field.value = value;
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.append(field);
      field.select();
      const copied = document.execCommand('copy');
      field.remove();
      if (!copied) throw new Error('Copy failed');
    }
    if (!isHeroAddress) button.textContent = document.body.dataset.copied;
    if (status) status.textContent = document.body.dataset.copied;
    window.setTimeout(() => {
      button.innerHTML = original;
      if (isHeroAddress && status) status.textContent = '';
    }, 2200);
  } catch {
    if (status) status.textContent = document.body.dataset.copyError;
  }
});
