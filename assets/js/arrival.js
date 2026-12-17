const arrivalGuide = document.getElementById('before-stay');

function revealArrivalSection() {
  const id = location.hash.slice(1);
  if (id === arrivalGuide.id) {
    for (const panel of arrivalGuide.querySelectorAll('details[open]')) panel.open = false;
    return;
  }

  const target = document.getElementById(id);
  if (!target || !arrivalGuide.contains(target)) return;

  const panels = [];
  for (let panel = target.closest('details'); panel; panel = panel.parentElement.closest('details')) {
    if (!panel.open) panels.unshift(panel);
  }
  if (!panels.length) return;

  for (const panel of panels) panel.open = true;
  target.scrollIntoView();
}

window.addEventListener('hashchange', revealArrivalSection);
revealArrivalSection();
