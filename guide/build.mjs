import { createHash } from 'node:crypto';
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { appliances, languages } from './catalog.mjs';
import { homePath, renderHome, renderLanguagePicker } from './home.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const args = process.argv.slice(2);
const preview = args.includes('--preview');
const check = args.includes('--check');
if (args.some((arg) => arg !== '--preview' && arg !== '--check')) {
  throw new Error('Usage: node guide/build.mjs [--preview] [--check]');
}
const imageExtensions = ['png', 'jpg', 'jpeg', 'webp', 'avif', 'gif', 'svg'];
const escape = (value) => value.replace(/[&<>"']/g, (ch) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[ch]);
const assetVersion = (data) => createHash('sha256').update(data).digest('hex').slice(0, 12);
const [homeStyle, guideStyle, viewerScript] = await Promise.all(
  ['assets/css/home.css', 'assets/css/guide.css', 'assets/js/viewer.js'].map(
    async (path) => assetVersion(await readFile(join(root, path))),
  ),
);

async function imageAsset(directory, stem) {
  let files;
  try { files = await readdir(join(root, directory), { withFileTypes: true }); }
  catch (error) {
    if (error.code === 'ENOENT') return null;
    throw error;
  }
  const matches = files.filter((file) => file.isFile() && imageExtensions.some(
    (extension) => file.name.toLowerCase() === `${stem}.${extension}`,
  ));
  if (matches.length > 1) throw new Error(`Keep one image for ${directory}/${stem}`);
  if (!matches.length) return null;
  const file = matches[0].name;
  const data = await readFile(join(root, directory, file));
  if (!data.length) throw new Error(`Empty image: ${directory}/${file}`);
  const version = assetVersion(data);
  const png = data.length >= 24 && data.subarray(0, 8).equals(Buffer.from('89504e470d0a1a0a', 'hex'));
  return {
    url: `${encodeURIComponent(file)}?v=${version}`,
    dimensions: png ? ` width="${data.readUInt32BE(16)}" height="${data.readUInt32BE(20)}"` : '',
  };
}

function shell({ lang, base, title, body, logo, viewer = false, manual = false }) {
  const wordmark = logo
    ? `<div class="brand-logo-frame"><img class="brand-logo" src="${base}assets/brand/${logo.url}" alt="PAUSE — INSPIRED KOREAN STAY"></div>`
    : '<span class="wordmark">PAUSE</span><p lang="en" class="brand-line">INSPIRED KOREAN STAY</p>';
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="#FBF7F4">
  <title>${escape(title)} | PAUSE</title>
  <link rel="stylesheet" href="${base}assets/css/guide.css${manual ? `?v=${guideStyle}` : ''}">
  ${viewer ? `<script src="${base}assets/js/viewer.js?v=${viewerScript}" defer></script>` : ''}
</head>
<body>
  <header class="brand${viewer ? ' brand--manual' : ''}">
    ${wordmark}
  </header>
${body}
</body>
</html>
`;
}

function picker(appliance) {
  const cards = languages.map((language) => `      <li>
        <a class="language-card" href="${language.key}/" lang="${language.tag}" hreflang="${language.tag}">
          <span>${language.name}</span>
          <span class="language-description">${escape(appliance.titles[language.key])}</span>
        </a>
      </li>`).join('\n');
  return `  <main class="picker">
    <div class="picker-heading">
      <span class="appliance-icon appliance-icon--${appliance.type}" aria-hidden="true"></span>
      <h1>${escape(appliance.label)}</h1>
      <p>언어 선택 <span aria-hidden="true">/</span> <span lang="en">Choose a language</span></p>
    </div>
    <nav aria-label="언어 선택 / Choose a language">
      <ul class="language-list">
${cards}
      </ul>
    </nav>
  </main>`;
}

function imageViewer(title, language, image) {
  if (!image) return `    <p class="notice">${language.pending}</p>`;
  const src = `../images/${image.url}`;
  return `    <a class="sheet" href="${src}" id="open-zoom">
      <span class="zoom-label"><span aria-hidden="true" class="zoom-icon"></span>${language.zoom}</span>
      <img id="guide-image" src="${src}"${image.dimensions} alt="${escape(title)}" decoding="async" fetchpriority="high">
    </a>
    <p class="notice" id="image-error" hidden><a href="${src}">${language.failed}</a></p>
    <dialog class="zoom-dialog" id="zoom-dialog" aria-labelledby="zoom-title">
      <div class="zoom-toolbar">
        <h2 id="zoom-title">${language.zoom}</h2>
        <div class="zoom-controls">
          <button type="button" id="zoom-out" aria-label="${language.decrease}">−</button>
          <output id="zoom-percent" aria-live="polite">150%</output>
          <button type="button" id="zoom-in" aria-label="${language.increase}">+</button>
          <form method="dialog"><button type="submit" class="zoom-close" autofocus>${language.close}</button></form>
        </div>
      </div>
      <div class="zoom-scroll" id="zoom-scroll" tabindex="0" aria-label="${language.zoom}">
        <img id="zoom-image" alt="${escape(title)}" decoding="async">
      </div>
    </dialog>`;
}

async function output(path, html) {
  const destination = resolve(root, path);
  if (check) {
    if (await readFile(destination, 'utf8') !== html) throw new Error(`Stale page: ${path}`);
  } else {
    await mkdir(dirname(destination), { recursive: true });
    await writeFile(destination, html);
  }
}

const logo = await imageAsset('assets/brand', 'pause-logo');
const seenRoutes = new Set();
const guides = [];
for (const appliance of appliances) {
  if (!/^[a-z0-9-]+(?:\/[a-z0-9-]+)*$/.test(appliance.route) || seenRoutes.has(appliance.route)) {
    throw new Error(`Invalid or duplicate route: ${appliance.route}`);
  }
  seenRoutes.add(appliance.route);
  for (const language of languages) {
    if (!appliance.titles[language.key]) throw new Error(`Missing ${language.key} title for ${appliance.route}`);
    const image = await imageAsset(`${appliance.route}/images`, language.key);
    guides.push({ appliance, language, image });
  }
}

const missing = [
  ...(!logo ? ['assets/brand/pause-logo'] : []),
  ...guides.filter(({ image }) => !image).map(({ appliance, language }) => `${appliance.route}/images/${language.key}`),
];
if (missing.length && !preview) throw new Error(`Add the original images before release:\n${missing.join('\n')}`);

for (const appliance of appliances) {
  const base = '../'.repeat(appliance.route.split('/').length);
  const manualBase = `../${base}`;
  const homeSection = appliance.type === 'waste' ? 'waste' : 'facilities';
  const nextGuide = appliances.find(({ route }) => route === appliance.nextRoute);
  if (appliance.nextRoute && !nextGuide) throw new Error(`Missing next guide: ${appliance.nextRoute}`);
  await output(`${appliance.route}/index.html`, shell({
    lang: 'ko', base, title: appliance.label, body: picker(appliance), logo,
  }));
  for (const { language, image } of guides.filter((guide) => guide.appliance === appliance)) {
    const title = appliance.titles[language.key];
    const nextLink = nextGuide
      ? `\n    <a class="language-return next-guide" href="${manualBase}${nextGuide.route}/${language.key}/">${escape(nextGuide.titles[language.key])}</a>`
      : '';
    const body = `  <main class="manual">
    <div class="manual-navigation">
      <a class="language-return" id="back-to-guide" href="${manualBase}${homePath(language.key)}#${homeSection}"><span aria-hidden="true">←</span> ${language.guideBack}</a>
      <a class="language-return" href="../">${language.back}</a>
    </div>
    <h1>${escape(title)}</h1>
${imageViewer(title, language, image)}${nextLink}
  </main>`;
    await output(`${appliance.route}/${language.key}/index.html`, shell({
      lang: language.tag, base: manualBase, title, body, logo, viewer: Boolean(image), manual: true,
    }));
  }
}
await output('index.html', renderLanguagePicker({ languages, logo, homeStyle }));
for (const language of languages) {
  await output(homePath(language.key), renderHome(language, { languages, appliances, logo, escape, homeStyle }));
}

console.log(`${check ? 'Checked' : 'Generated'} ${appliances.length + guides.length + languages.length + 1} pages${preview ? ' (preview)' : ''}.`);
