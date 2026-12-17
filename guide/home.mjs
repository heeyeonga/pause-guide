import { homeCopy } from './home-content.mjs';

const street = '서울시 동대문구 천호대로29가길 38-2';
const lot = '서울시 동대문구 용두동 39-515';
const mapUrl = `https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(street)}`;
const pretendard = 'https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css';

export function homePath(key) {
  return `${key}.html`;
}

function homeBrand(logo) {
  const brand = logo
    ? `<span class="brand-image"><img src="assets/brand/${logo.url}" alt="PAUSE"></span>`
    : '<span>PAUSE</span>';
  return `<a class="brand" href="./">${brand}</a>`;
}

function roomPhoto(photoAlt, sizes) {
  return `<img class="hero-photo" src="assets/home/pause-room-800.webp"
        srcset="assets/home/pause-room-800.webp 800w, assets/home/pause-room-1600.webp 1600w"
        sizes="${sizes}" width="1600" height="1200" alt="${photoAlt}" fetchpriority="high">`;
}

function pageHeader(title, lang, homeStyle) {
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="#f8f5ee">
  <title>${title}</title>
  <link rel="stylesheet" href="${pretendard}" crossorigin>
  <link rel="stylesheet" href="assets/css/home.css?v=${homeStyle}">
</head>`;
}

export function renderLanguagePicker({ languages, logo, homeStyle }) {
  const links = languages.map(({ key, tag, name }) => `        <li><a href="${homePath(key)}" lang="${tag}" hreflang="${tag}">${name}<span aria-hidden="true">›</span></a></li>`).join('\n');
  return `${pageHeader('PAUSE · 숙소 가이드 / Guest guide', 'ko', homeStyle)}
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

export function renderHome(language, { languages, appliances, logo, escape, homeStyle }) {
  const key = language.key;
  const copy = homeCopy[key];
  const languageLinks = languages.map((item) => {
    const current = item.key === key ? ' aria-current="page"' : '';
    return `<a href="${homePath(item.key)}" lang="${item.tag}" hreflang="${item.tag}"${current}>${item.name}</a>`;
  }).join('\n        ');
  const manualLinks = (items) => items.map(({ route, titles }) => `          <li><a href="${route}/${key}/">${escape(titles[key])}<span aria-hidden="true">↗</span></a></li>`).join('\n');
  const facilities = appliances.filter(({ type }) => type !== 'waste');
  const wasteGuides = appliances.filter(({ type }) => type === 'waste');
  const questions = [
    [copy.doorQuestion, copy.doorAnswer],
    [copy.wifiQuestion, copy.wifiSteps],
    [copy.heatingQuestion, copy.heatingAnswer],
  ];

  return `${pageHeader(copy.title, language.tag, homeStyle)}
<body class="guest-page" id="top">
  <header class="site-header wrap">
    ${homeBrand(logo)}
    <nav class="languages" aria-label="${language.name} / Language">
        ${languageLinks}
    </nav>
  </header>
  <main class="wrap">
    <section class="welcome" aria-labelledby="page-title">
      <div class="welcome-heading">
        <p class="location">${copy.location}</p>
        <h1 id="page-title">${copy.heading}</h1>
      </div>
      ${roomPhoto(copy.photoAlt, '(max-width: 700px) calc(100vw - 2.5rem), 520px')}
      <dl class="stay-times">
        <div><dt>${copy.checkIn}</dt><dd><time datetime="16:00">${copy.inTime}</time></dd></div>
        <div><dt>${copy.checkOut}</dt><dd><time datetime="11:00">${copy.outTime}</time></dd></div>
      </dl>
    </section>
    <nav class="quick-links" aria-label="${copy.navigation}">
      <div class="journey-links">
        <a class="journey-card journey-card--arrival" href="#arrival">
          <strong>${copy.before}</strong>
          <span>${copy.beforeSummary}</span>
        </a>
        <a class="journey-card" href="#stay">
          <strong>${copy.during}</strong>
          <span>${copy.duringSummary}</span>
        </a>
      </div>
      <div class="quick-pills">
        <a href="#door-locks">${copy.door}</a>
        <a href="#wifi">Wi-Fi</a>
        <a href="#waste">${copy.waste}</a>
        <a href="#checkout">${copy.checkOut}</a>
      </div>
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
  <footer class="site-footer wrap">
    <span lang="en">PAUSE · INSPIRED KOREAN STAY</span>
    <a href="#top">${copy.top} <span aria-hidden="true">↑</span></a>
  </footer>
  <nav class="bottom-nav" aria-label="${copy.navigation}">
    <a href="#top">${copy.homeTab}</a>
    <a href="#arrival">${copy.arrivalTab}</a>
    <a href="#facilities">${copy.facilitiesTab}</a>
    <a href="#help">${copy.helpTab}</a>
  </nav>
</body>
</html>
`;
}
