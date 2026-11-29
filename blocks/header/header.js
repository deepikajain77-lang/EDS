import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

const isDesktop = window.matchMedia('(min-width: 900px)');

function toggleMenu(nav, forceExpanded = null) {
  const expanded = forceExpanded !== null
    ? !forceExpanded
    : nav.getAttribute('aria-expanded') === 'true';
  const button = nav.querySelector('.nav-hamburger button');

  document.body.style.overflowY = (expanded || isDesktop.matches) ? '' : 'hidden';
  nav.setAttribute('aria-expanded', expanded ? 'false' : 'true');
  if (button) {
    button.setAttribute('aria-label', expanded ? 'Open navigation' : 'Close navigation');
  }
}

export default async function decorate(block) {
  const navMeta = getMetadata('nav');
  const navPath = navMeta ? new URL(navMeta, window.location).pathname : '/nav';
  const fragment = await loadFragment(navPath);

  block.textContent = '';
  const nav = document.createElement('nav');
  nav.id = 'nav';
  nav.setAttribute('aria-label', 'Main navigation');

  while (fragment && fragment.firstElementChild) {
    nav.append(fragment.firstElementChild);
  }

  const classes = ['brand', 'sections', 'tools'];
  classes.forEach((c, i) => {
    const section = nav.children[i];
    if (section) section.classList.add(`nav-${c}`);
  });

  // Top Blue Utility Bar
  const utilityBar = document.createElement('div');
  utilityBar.className = 'nav-utility-bar';

  const utilityInner = document.createElement('div');
  utilityInner.className = 'nav-utility-inner';

  const toolsSection = nav.querySelector('.nav-tools');
  const toolItems = toolsSection ? [...toolsSection.querySelectorAll('li, p')] : [];

  const locationSlot = document.createElement('div');
  locationSlot.className = 'nav-utility-location';
  if (toolItems[0]) {
    locationSlot.innerHTML = `<span aria-hidden="true">🌐</span> ${toolItems[0].innerHTML}`;
  } else {
    locationSlot.innerHTML = '<span aria-hidden="true">🌐</span> <a href="/">INDIA Select your location</a>';
  }

  const searchForm = document.createElement('form');
  searchForm.className = 'nav-utility-search';
  searchForm.setAttribute('role', 'search');
  searchForm.innerHTML = `
    <label for="eaton-header-search" class="sr-only">Search site</label>
    <input id="eaton-header-search" type="search" name="q" placeholder="Search" autocomplete="off" />
    <button type="submit" aria-label="Submit search">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
        <circle cx="11" cy="11" r="7"></circle>
        <line x1="20" y1="20" x2="16.2" y2="16.2"></line>
      </svg>
    </button>
  `;
  searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = searchForm.querySelector('input')?.value.trim();
    if (query) {
      window.location.href = `/?q=${encodeURIComponent(query)}`;
    }
  });

  const accountSlot = document.createElement('div');
  accountSlot.className = 'nav-utility-account';
  if (toolItems[1]) {
    accountSlot.innerHTML = `<span aria-hidden="true">👤</span> ${toolItems[1].innerHTML}`;
  } else {
    accountSlot.innerHTML = '<span aria-hidden="true">👤</span> <a href="/">Sign In / Register</a>';
  }

  utilityInner.append(locationSlot, searchForm, accountSlot);
  utilityBar.append(utilityInner);
  if (toolsSection) toolsSection.remove();

  // Main White Navigation Bar
  const mainBar = document.createElement('div');
  mainBar.className = 'nav-main-bar';

  const mainInner = document.createElement('div');
  mainInner.className = 'nav-main-inner';

  const navBrand = nav.querySelector('.nav-brand');
  const brandImg = navBrand?.querySelector('img');
  if (brandImg && !brandImg.getAttribute('alt')) {
    brandImg.setAttribute('alt', 'Eaton Home');
  }
  const brandLink = navBrand?.querySelector('a');
  if (brandLink) {
    brandLink.className = 'nav-brand-link';
    brandLink.title = '';
  }

  const navSections = nav.querySelector('.nav-sections');

  const hamburger = document.createElement('div');
  hamburger.className = 'nav-hamburger';
  hamburger.innerHTML = `
    <button type="button" aria-controls="nav" aria-label="Open navigation">
      <span class="nav-hamburger-icon"></span>
    </button>
  `;
  hamburger.addEventListener('click', () => toggleMenu(nav));

  if (navBrand) mainInner.append(navBrand);
  if (navSections) mainInner.append(navSections);
  mainInner.append(hamburger);
  mainBar.append(mainInner);

  nav.replaceChildren(utilityBar, mainBar);
  nav.setAttribute('aria-expanded', 'false');

  isDesktop.addEventListener('change', () => toggleMenu(nav, isDesktop.matches));
  window.addEventListener('keydown', (e) => {
    if (e.code === 'Escape' && nav.getAttribute('aria-expanded') === 'true') {
      toggleMenu(nav, false);
      nav.querySelector('.nav-hamburger button')?.focus();
    }
  });

  const navWrapper = document.createElement('div');
  navWrapper.className = 'nav-wrapper';
  navWrapper.append(nav);
  block.append(navWrapper);
}