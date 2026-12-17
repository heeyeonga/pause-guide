import { homeCopy } from './home-content.mjs';

const street = '서울시 동대문구 천호대로29가길 38-2';
const lot = '서울시 동대문구 용두동 39-515';
const mapUrl = `https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(street)}`;

export function homePath(key) {
  return `${key}.html`;
}

function homeBrand(logo) {
  const brand = logo
    ? `<span class="brand-image"><img src="assets/brand/${logo.url}" alt="PAUSE"></span>`
    : '<span>PAUSE</span>';
  return `<a class="brand" href="./">${brand}</a>`;
}

function photoHero(heading, photoAlt) {
  return `    <section class="hero" aria-labelledby="page-title">
      <img class="hero-photo" src="assets/home/pause-room-800.webp"
        srcset="assets/home/pause-room-800.webp 800w, assets/home/pause-room-1600.webp 1600w"
        sizes="(max-width: 820px) calc(100vw - 2rem), 820px" width="1600" height="1200"
        alt="${photoAlt}" fetchpriority="high">
      <h1 id="page-title">${heading}</h1>
    </section>`;
}

function pageHeader(title, lang) {
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="#f8f4ee">
  <title>${title}</title>
  <link rel="stylesheet" href="assets/css/home.css">
</head>`;
}

export function renderLanguagePicker({ languages, logo }) {
  const links = languages.map(({ key, tag, name }) => `        <li><a href="${homePath(key)}" lang="${tag}" hreflang="${tag}">${name}<span aria-hidden="true">›</span></a></li>`).join('\n');
  return `${pageHeader('PAUSE · 숙소 가이드 / Guest guide', 'ko')}
<body class="start">
  <header class="site-header wrap">${homeBrand(logo)}</header>
  <main class="wrap">
${photoHero('PAUSE', homeCopy.ko.photoAlt)}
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

export function renderHome(language, { languages, appliances, logo, escape }) {
  const key = language.key;
  const copy = homeCopy[key];
  const languageLinks = languages.map((item) => {
    const current = item.key === key ? ' aria-current="page"' : '';
    return `<a href="${homePath(item.key)}" lang="${item.tag}" hreflang="${item.tag}"${current}>${item.name}</a>`;
  }).join('\n        ');
  const manualLinks = (items) => items.map(({ route, titles }) => `          <li><a href="${route}/${key}/">${escape(titles[key])}<span aria-hidden="true">↗</span></a></li>`).join('\n');
  const facilities = appliances.filter(({ type }) => type !== 'waste');
  const wasteGuides = appliances.filter(({ type }) => type === 'waste');

  return `${pageHeader(copy.title, language.tag)}
<body id="top">
  <header class="site-header wrap">
    ${homeBrand(logo)}
    <nav class="languages" aria-label="${language.name} / Language">
        ${languageLinks}
    </nav>
  </header>
  <main class="wrap">
${photoHero(copy.heading, copy.photoAlt)}
    <dl class="stay-times">
      <div><dt>${copy.checkIn}</dt><dd><time datetime="16:00">${copy.inTime}</time></dd></div>
      <div><dt>${copy.checkOut}</dt><dd><time datetime="11:00">${copy.outTime}</time></dd></div>
    </dl>
    <nav class="quick-links" aria-label="${copy.navigation}">
      <a href="#arrival">${copy.arrival}<span aria-hidden="true">↓</span></a>
      <a href="#wifi">${copy.wifi}<span aria-hidden="true">↓</span></a>
      <a href="#facilities">${copy.facilities}<span aria-hidden="true">↓</span></a>
      <a href="#waste">${copy.waste}<span aria-hidden="true">↓</span></a>
    </nav>
    <section class="section" id="arrival" aria-labelledby="arrival-title">
      <h2 id="arrival-title">${copy.arrival}</h2>
      <div class="address-panel">
        <div>
          <h3>${copy.address}</h3>
          <p class="street" lang="ko">${street}</p>
          <p class="lot" lang="ko">${lot}</p>
          <p class="floor">${copy.floor}</p>
        </div>
        <a class="map-link" href="${mapUrl}">${copy.map}<span aria-hidden="true">↗</span></a>
      </div>
      <h3 class="door-title">${copy.door}</h3>
      <div class="door-grid">
        <article class="door-card">
          <div class="door-figure"><img src="assets/home/main-gate.webp" width="680" height="682" alt="" loading="lazy"></div>
          <div class="door-copy"><h4>${copy.gate}</h4><p>${copy.gateSteps}</p></div>
        </article>
        <article class="door-card">
          <div class="door-figure"><img src="assets/home/first-floor-door.webp" width="568" height="568" alt="" loading="lazy"></div>
          <div class="door-copy"><h4>${copy.room}</h4><p>${copy.roomSteps}</p></div>
        </article>
      </div>
    </section>
    <section class="section" id="wifi" aria-labelledby="wifi-title">
      <h2 id="wifi-title">${copy.wifi}</h2>
      <p class="wifi-panel">${copy.wifiSteps}</p>
    </section>
    <section class="section" id="facilities" aria-labelledby="facilities-title">
      <h2 id="facilities-title">${copy.facilities}</h2>
      <ul class="manual-links">
${manualLinks(facilities)}
      </ul>
    </section>
    <section class="section" id="waste" aria-labelledby="waste-title">
      <h2 id="waste-title">${copy.waste}</h2>
      <ul class="manual-links">
${manualLinks(wasteGuides)}
      </ul>
    </section>
  </main>
  <footer class="site-footer wrap">
    <span lang="en">PAUSE · INSPIRED KOREAN STAY</span>
    <a href="#top">${copy.top} <span aria-hidden="true">↑</span></a>
  </footer>
</body>
</html>
`;
}
