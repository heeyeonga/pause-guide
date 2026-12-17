const arrivalGuide = document.getElementById('before-stay');
const tabList = arrivalGuide.querySelector('.transport-tabs');
const tabs = Array.from(tabList?.querySelectorAll('a') ?? [], (tab) => ({
  tab,
  panel: document.getElementById(tab.hash.slice(1)),
}));

function selectTransportTab(selected) {
  for (const option of tabs) {
    const active = option === selected;
    option.tab.setAttribute('aria-selected', String(active));
    option.tab.tabIndex = active ? 0 : -1;
    option.panel.hidden = !active;
  }
}

tabList?.setAttribute('role', 'tablist');
tabs.forEach(({ tab, panel }, index) => {
  tab.setAttribute('role', 'tab');
  tab.setAttribute('aria-controls', panel.id);
  panel.setAttribute('role', 'tabpanel');
  panel.tabIndex = 0;

  tab.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    selectTransportTab(tabs[index]);
  });

  tab.addEventListener('keydown', (event) => {
    const next = {
      ' ': index,
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    selectTransportTab(tabs[next]);
    tabs[next].tab.focus();
  });
});
selectTransportTab(tabs[0]);

function revealArrivalSection() {
  const id = location.hash.slice(1);
  if (id === arrivalGuide.id) {
    for (const panel of arrivalGuide.querySelectorAll('details[open]')) panel.open = false;
    return;
  }

  const target = document.getElementById(id);
  if (!target || !arrivalGuide.contains(target)) return;

  const transportTab = tabs.find(({ panel }) => panel.contains(target));
  const tabWasHidden = transportTab?.panel.hidden;
  const linksToTab = transportTab?.panel === target;
  if (transportTab || id === 'transport') selectTransportTab(transportTab ?? tabs[0]);

  const panels = [];
  for (let panel = target.closest('details'); panel; panel = panel.parentElement.closest('details')) {
    if (!panel.open) panels.unshift(panel);
  }
  for (const panel of panels) panel.open = true;
  if (panels.length || tabWasHidden || linksToTab) {
    (linksToTab ? tabList : target).scrollIntoView();
  }
}

window.addEventListener('hashchange', revealArrivalSection);
revealArrivalSection();
