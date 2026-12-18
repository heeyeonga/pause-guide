import './room-gallery.js';

const form = document.querySelector('.guide-search');
const query = form.querySelector('input');
const results = document.querySelector('.guide-search-results');
const status = results.querySelector('[role="status"]');
const entries = [...results.querySelectorAll('li')].map((row) => ({
  row,
  words: wordsIn(`${row.textContent} ${row.dataset.keywords}`).join(''),
}));

function wordsIn(value) {
  return value.normalize('NFKC').toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
}

function showResults() {
  const terms = wordsIn(query.value);
  results.hidden = terms.length === 0;
  if (results.hidden) {
    status.textContent = '';
    return;
  }

  let count = 0;
  for (const { row, words } of entries) {
    row.hidden = !terms.every((term) => words.includes(term));
    count += Number(!row.hidden);
  }

  status.textContent = count === 0
    ? results.dataset.empty
    : results.dataset.count.replace('{count}', count);
}

form.hidden = false;
query.addEventListener('input', showResults);
form.addEventListener('submit', (event) => {
  event.preventDefault();
  showResults();
});
showResults();
