import { homeCopy } from './home-content.mjs';
import { renderLanguageMenu } from './language-menu.mjs';
import { nearbyCopy, places } from './nearby-content.mjs';
import { winterCopy, winterPlaces } from './winter-content.mjs';
import { renderAppPanels, renderCopyAddresses, street } from './guest-apps.mjs';

const lot = '서울시 동대문구 용두동 39-515';
const mapUrl = `https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(street)}`;
const pretendard = 'https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css';
const fullRoomPhoto = 'assets/home/pause-room-1600.webp';
const shortcutIcons = {
  address: 'M19 10c0 5-7 10-7 10S5 15 5 10a7 7 0 1 1 14 0Z M14.25 10a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z',
  door: 'M7.5 10V7a4.5 4.5 0 0 1 9 0v3 M6 10h12a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1Z M12 14v2.5',
  wifi: 'M3 8.5a14 14 0 0 1 18 0 M6 12a9.5 9.5 0 0 1 12 0 M9 15.5a4.8 4.8 0 0 1 6 0 M12 19h.01',
  ac: 'M4 5h16a1.5 1.5 0 0 1 1.5 1.5v6A1.5 1.5 0 0 1 20 14H4a1.5 1.5 0 0 1-1.5-1.5v-6A1.5 1.5 0 0 1 4 5Z M6 11h12 M8 17v2 M12 17v3 M16 17v2',
  waste: 'M4 6h16 M9 6V4h6v2 M6.5 6l1 14h9l1-14 M10 10v6 M14 10v6',
  checkout: 'M10 4H5v16h5 M9 12h12m-4-4 4 4-4 4',
};

function renderFrequentGuides(copy, key, acRoute, escape) {
  const hints = copy.frequentGuides;
  const links = [
    { icon: 'address', href: '#stay-address', title: copy.address, hint: hints.address },
    { icon: 'door', href: '#door-locks', title: copy.door, hint: hints.door },
    { icon: 'wifi', href: '#wifi', title: 'Wi-Fi', hint: hints.wifi },
    { icon: 'ac', href: `${acRoute}/${key}/`, title: hints.ac, hint: hints.acHint },
    { icon: 'waste', href: '#waste', title: copy.waste, hint: hints.waste },
    { icon: 'checkout', href: '#checkout', title: copy.checkOut, hint: hints.checkout },
  ];
  return `      <div class="frequent-guides">
        <h3>${escape(hints.title)}</h3>
        <ul class="frequent-guide-grid" role="list">
${links.map(({ icon, href, title, hint }) => `          <li>
            <a class="frequent-guide-link" href="${href}">
              <span class="frequent-guide-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" focusable="false"><path d="${shortcutIcons[icon]}"/></svg>
              </span>
              <strong>${escape(title)}</strong>
              <span class="frequent-guide-hint">${escape(hint)}</span>
            </a>
          </li>`).join('\n')}
        </ul>
      </div>`;
}

export function homePath(key) {
  return `${key}.html`;
}

export function nearbyPath(key) {
  return `nearby-${key}.html`;
}

function homeBrand(logo) {
  const brand = logo
    ? `<img class="brand-image" src="assets/brand/${logo.url}"${logo.dimensions} alt="PAUSE">`
    : '<span>PAUSE</span>';
  return `<a class="brand" href="./">${brand}</a>`;
}

function roomPhoto(photoAlt, sizes, loading = 'fetchpriority="high"') {
  return `<img class="hero-photo" src="assets/home/pause-room-800.webp"
        srcset="assets/home/pause-room-800.webp 800w, ${fullRoomPhoto} 1600w"
        sizes="${sizes}" width="1600" height="1200" alt="${photoAlt}" ${loading}>`;
}

function pageHeader(title, lang, homeStyle, languageStyle, scripts = []) {
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="#f8f5ee">
  <title>${title}</title>
  <link rel="stylesheet" href="${pretendard}" crossorigin>
  <link rel="stylesheet" href="assets/css/home.css?v=${homeStyle}">
  <link rel="stylesheet" href="assets/css/language-menu.css?v=${languageStyle}">${scripts.map(([file, version]) => `\n  <script type="module" src="assets/js/${file}.js?v=${version}"></script>`).join('')}
</head>`;
}

function siteHeader(language, { languages, logo }, nearby = false) {
  return `  <header class="site-header wrap">
    ${homeBrand(logo)}
    ${renderLanguageMenu(languages, language, nearby ? nearbyPath : homePath)}
  </header>`;
}

function siteTabs(language, nearby = false) {
  const copy = homeCopy[language.key];
  const prefix = nearby ? homePath(language.key) : '';
  const currentPage = nearby ? ' aria-current="page"' : '';
  return `  <nav class="tab-bar" aria-label="${copy.tabs}">
    <div class="site-tabs wrap">
      <a class="stay-tab" href="${prefix || '#top'}">${copy.homeTab}</a>
      <a href="${nearbyPath(language.key)}"${currentPage}>${copy.nearbyTab}</a>
      <a class="guide-tab" href="${prefix}#stay">${copy.facilitiesTab}</a>
      <a class="faq-tab" href="${prefix}#help">${copy.helpTab}</a>
    </div>
  </nav>`;
}

function siteFooter(copy) {
  return `  <footer class="site-footer wrap">
    <span lang="en">PAUSE · INSPIRED KOREAN STAY</span>
    <a href="#top">${copy.top} <span aria-hidden="true">↑</span></a>
  </footer>`;
}

export function renderLanguagePicker({ languages, logo, homeStyle, languageStyle }) {
  const links = languages.map(({ key, tag, name, flag }) => `        <li><a href="${homePath(key)}" lang="${tag}" hreflang="${tag}"><span class="language-flag" aria-hidden="true">${flag}</span> <span>${name}</span><span aria-hidden="true">›</span></a></li>`).join('\n');
  return `${pageHeader('PAUSE · 숙소 가이드 / Guest guide', 'ko', homeStyle, languageStyle)}
<body class="start">
  <header class="site-header wrap">${homeBrand(logo)}</header>
  <main class="wrap">
    <section class="hero" aria-labelledby="page-title">
      ${roomPhoto(homeCopy.ko.photoAlt, '(max-width: 880px) calc(100vw - 2.5rem), 840px')}
      <h1 id="page-title">숙소 가이드</h1>
    </section>
    <nav class="language-picker" aria-labelledby="language-title">
      <h2 id="language-title">언어 선택 <span lang="en">Choose a language</span></h2>
      <ul>
${links}
      </ul>
    </nav>
  </main>
</body>
</html>
`;
}

export function renderHome(language, { languages, appliances, logo, escape, homeStyle, languageStyle, weatherScript, addressScript }) {
  const key = language.key;
  const copy = homeCopy[key];
  const winter = winterCopy[key];
  const manualLinks = (items) => items.map(({ route, titles }) => `          <li><a href="${route}/${key}/">${escape(titles[key])}<span aria-hidden="true">↗</span></a></li>`).join('\n');
  const facilities = appliances.filter(({ type }) => type !== 'waste');
  const airConditioner = facilities.find(({ type }) => type === 'ac');
  const wasteGuides = appliances.filter(({ type }) => type === 'waste');
  const questions = [
    [copy.doorQuestion, copy.doorAnswer],
    [copy.wifiQuestion, copy.wifiSteps],
    [copy.heatingQuestion, copy.heatingAnswer],
  ];

  return `${pageHeader(copy.title, language.tag, homeStyle, languageStyle, [['weather', weatherScript], ['address', addressScript]])}
<body class="guest-page home-page" id="top">
  <div class="welcome-photo" aria-hidden="true">${roomPhoto('', '100vw')}</div>
${siteHeader(language, { languages, logo })}
  <main class="wrap">
    <section class="welcome" aria-labelledby="page-title">
      <div class="welcome-heading">
        <p class="location">${copy.heroLabel}</p>
        <h1 id="page-title">${copy.heading}</h1>
        <p class="welcome-intro">${copy.intro}</p>
        <dl class="stay-times">
          <div><dt>${copy.checkIn}</dt><dd><time datetime="16:00">${copy.inTime}</time></dd></div>
          <div><dt>${copy.checkOut}</dt><dd><time datetime="11:00">${copy.outTime}</time></dd></div>
        </dl>
      </div>
      <section class="seoul-weather" aria-label="${copy.weatherTitle}" data-language="${key}">
        <time class="seoul-date" hidden></time>
        <div class="weather-strip">
          <span class="weather-icon" aria-hidden="true">☼</span>
          <a class="weather-fallback" href="https://wttr.in/Seoul">${copy.weatherLink} <span aria-hidden="true">↗</span></a>
          <div class="weather-values" hidden>
            <span class="weather-condition"></span>
            <strong class="weather-temperature"></strong>
            <span class="weather-range" hidden>
              <span>${copy.high} <span class="weather-high"></span></span>
              <span>${copy.low} <span class="weather-low"></span></span>
            </span>
          </div>
          <a class="weather-source" href="https://wttr.in/Seoul" aria-label="${copy.weatherLink} (wttr.in)" hidden>↗</a>
        </div>
      </section>
    </section>
    <section class="winter-card" aria-labelledby="winter-card-title">
      <p class="winter-season">${winter.season}</p>
      <h2 id="winter-card-title">${winter.title}</h2>
      <p class="winter-intro">${winter.intro}</p>
      <a class="winter-link" href="${nearbyPath(key)}#winter">${winter.link} <span aria-hidden="true">→</span></a>
    </section>
    <nav class="quick-links" id="quick-links" aria-labelledby="quick-links-title">
      <h2 id="quick-links-title">${copy.navigation}</h2>
      <div class="journey-links">
        <a class="journey-card journey-card--arrival" href="#arrival">
          <strong>${copy.before}</strong>
          <span>${copy.beforeSummary}</span>
        </a>
        <a class="journey-card" href="#stay">
          <strong>${copy.during}</strong>
          <span>${copy.duringSummary}</span>
        </a>
        <a class="journey-card journey-card--service" href="#taxi-apps">
          <strong>${copy.taxi}</strong>
          <span>${copy.taxiService}</span>
        </a>
        <a class="journey-card journey-card--service" href="#delivery-apps">
          <strong>${copy.delivery}</strong>
          <span>${copy.deliveryService}</span>
        </a>
      </div>
${renderFrequentGuides(copy, key, airConditioner.route, escape)}
    </nav>
${renderAppPanels(key)}
    <section class="section room-tour" id="tour" aria-labelledby="tour-title">
      <h2 id="tour-title">${copy.tour}</h2>
      <a class="room-tour-link" href="${fullRoomPhoto}">
        ${roomPhoto(copy.photoAlt, '(max-width: 880px) calc(100vw - 2.5rem), 840px', 'loading="lazy"')}
        <span class="room-tour-caption"><strong>${copy.tourCaption}</strong><span>${copy.viewPhoto} <span aria-hidden="true">↗</span></span></span>
      </a>
    </section>
    <section class="section" id="arrival" aria-labelledby="arrival-title">
      <h2 id="arrival-title">${copy.arrival}</h2>
      <div class="address-panel" id="stay-address">
        <div class="arrival-address">
          <h3>${copy.address}</h3>
          ${renderCopyAddresses(key)}
          <p class="lot" lang="ko">${lot}</p>
          <p class="floor">${copy.floor}</p>
        </div>
        <a class="map-link" href="${mapUrl}">${copy.map}<span aria-hidden="true">↗</span></a>
      </div>
      <details class="fold door-fold" id="door-locks" open>
        <summary>${copy.door}</summary>
        <div class="door-grid">
          <article class="door-card">
            <div class="door-figure"><img src="assets/home/main-gate.webp" width="680" height="682" alt="" loading="lazy"></div>
            <div class="door-copy"><h3>${copy.gate}</h3><p>${copy.gateSteps}</p></div>
          </article>
          <article class="door-card">
            <div class="door-figure"><img src="assets/home/first-floor-door.webp" width="568" height="568" alt="" loading="lazy"></div>
            <div class="door-copy"><h3>${copy.room}</h3><p>${copy.roomSteps}</p></div>
          </article>
        </div>
      </details>
    </section>
    <section class="section stay" id="stay" aria-labelledby="stay-title">
      <h2 id="stay-title">${copy.during}</h2>
      <section class="stay-part wifi-panel" id="wifi" aria-labelledby="wifi-title">
        <h3 id="wifi-title">${copy.wifi}</h3>
        <p>${copy.wifiSteps}</p>
      </section>
      <section class="stay-part" id="facilities" aria-labelledby="facilities-title">
        <h3 id="facilities-title">${copy.facilities}</h3>
        <ul class="manual-links">
${manualLinks(facilities)}
        </ul>
      </section>
      <section class="stay-part" id="waste" aria-labelledby="waste-title">
        <h3 id="waste-title">${copy.waste}</h3>
        <ul class="manual-links">
${manualLinks(wasteGuides)}
        </ul>
      </section>
      <section class="stay-part checkout-panel" id="checkout" aria-labelledby="checkout-title">
        <h3 id="checkout-title">${copy.checkOut}</h3>
        <p>${copy.checkoutNote}</p>
      </section>
    </section>
    <section class="section" id="help" aria-labelledby="help-title">
      <h2 id="help-title">${copy.faq}</h2>
      <div class="faq">
${questions.map(([question, answer]) => `        <details class="fold"><summary>${question}</summary><p>${answer}</p></details>`).join('\n')}
      </div>
      <div class="contact-panel">
        <h3>${copy.contact}</h3>
        <p>${copy.contactNote}</p>
      </div>
    </section>
  </main>
${siteFooter(copy)}
${siteTabs(language)}
</body>
</html>
`;
}

export function renderNearby(language, { languages, logo, escape, homeStyle, languageStyle }) {
  const key = language.key;
  const copy = nearbyCopy[key];
  const home = homeCopy[key];
  const winter = winterCopy[key];
  const sections = ['food', 'experience'].map((section) => {
    const entries = places.filter((place) => place.section === section).map((place) => {
      const [name, description] = place.copy[key];
      const korean = key === 'ko' ? '' : `\n          <p class="place-name" lang="ko">${place.koreanName}</p>`;
      return `      <article class="place">
        <h3>${escape(name)}</h3>${korean}
        <p>${escape(description)}</p>
        <a class="place-link" href="${escape(place.url)}">${copy.details} <span aria-hidden="true">↗</span></a>
      </article>`;
    }).join('\n');
    return `    <section class="nearby-section" aria-labelledby="${section}-title">
      <h2 id="${section}-title">${copy[section]}</h2>
${entries}
    </section>`;
  }).join('\n');
  const formatDate = new Intl.DateTimeFormat(language.tag, {
    year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC',
  });
  const winterEntries = winterPlaces.map(({ mapName, start, end, official, copy: translations }) => {
    const [name, description] = translations[key];
    const date = (day) => `<time datetime="${day}">${formatDate.format(new Date(day))}</time>`;
    const schedule = start
      ? `${date(start)} — ${date(end)}`
      : end && winter.through.replace('{date}', date(end));
    return `      <article class="place">
        <h3>${escape(name)}</h3>${schedule ? `\n        <p class="winter-date">${schedule}</p>` : ''}
        <p>${escape(description)}</p>
        <p class="place-name" lang="ko">${mapName}</p>
        <div class="place-links">
          <a class="place-link" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(mapName + ' 서울')}">${home.map} <span aria-hidden="true">↗</span></a>
          <a class="place-link" href="${escape(official[key] ?? official.ko)}">${copy.details} <span aria-hidden="true">↗</span></a>
        </div>
      </article>`;
  }).join('\n');
  return `${pageHeader(escape(copy.title) + ' | PAUSE', language.tag, homeStyle, languageStyle)}
<body class="guest-page nearby-page" id="top">
${siteHeader(language, { languages, logo }, true)}
  <main class="wrap">
    <div class="nearby-heading">
      <p class="location">${home.location}</p>
      <h1>${copy.title}</h1>
    </div>
${sections}
    <section class="nearby-section winter-places" id="winter" aria-labelledby="winter-title">
      <p class="location">${winter.season}</p>
      <h2 id="winter-title">${winter.title}</h2>
${winterEntries}
    </section>
  </main>
${siteFooter(home)}
${siteTabs(language, true)}
</body>
</html>
`;
}
