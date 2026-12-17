const arrivalGuide = document.getElementById('before-stay');

function revealArrivalSection() {
  const target = document.getElementById(location.hash.slice(1));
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
