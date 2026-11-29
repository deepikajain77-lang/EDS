function setupPagination(block, ul, cards, perPage = 4) {
  const totalPages = Math.ceil(cards.length / perPage);
console.log('cards count:', cards.length, 'totalPages:', totalPages);
if (totalPages <= 1) return;

  let currentPage = 0;

  const nav = document.createElement('nav');
  nav.className = 'cards-pagination';
  nav.setAttribute('aria-label', 'Featured highlights pagination');

  const status = document.createElement('span');
  status.className = 'sr-only';
  status.setAttribute('aria-live', 'polite');

  const dots = [];

  const showPage = (pageIndex) => {
    currentPage = Math.max(0, Math.min(pageIndex, totalPages - 1));
    const start = currentPage * perPage;
    const end = start + perPage;

    cards.forEach((card, idx) => {
      const isVisible = idx >= start && idx < end;
      card.hidden = !isVisible;
      card.classList.toggle('is-hidden', !isVisible);
    });

    dots.forEach((dot, idx) => {
      const isActive = idx === currentPage;
      dot.classList.toggle('is-active', isActive);
      dot.setAttribute('aria-current', isActive ? 'true' : 'false');
    });

    status.textContent = `Showing page ${currentPage + 1} of ${totalPages}`;
  };

  for (let i = 0; i < totalPages; i += 1) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cards-pagination-dot';
    btn.setAttribute('aria-label', `Go to page ${i + 1} of ${totalPages}`);
    btn.setAttribute('aria-current', i === 0 ? 'true' : 'false');

    btn.addEventListener('click', () => {
      showPage(i);
    });

    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        const next = (currentPage + 1) % totalPages;
        showPage(next);
        dots[next].focus();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const prev = (currentPage - 1 + totalPages) % totalPages;
        showPage(prev);
        dots[prev].focus();
      }
    });

    dots.push(btn);
    nav.append(btn);
  }

  nav.append(status);
  block.append(nav);
  showPage(0);
}

export default function decorate(block) {
  const ul = document.createElement('ul');
  ul.className = 'cards-list';

  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    li.className = 'cards-card';

    let imageWrapper = null;
    const bodyWrapper = document.createElement('div');
    bodyWrapper.className = 'cards-card-body';

    [...row.children].forEach((cell) => {
      const media = cell.querySelector('picture, img');

      if (media && !imageWrapper) {
        imageWrapper = document.createElement('div');
        imageWrapper.className = 'cards-card-image';

        const img = cell.querySelector('img');
        if (img && !img.hasAttribute('alt')) {
          img.setAttribute('alt', '');
        }

        const picture = cell.querySelector('picture');
        imageWrapper.append(picture || media);

        while (cell.firstChild) {
          const child = cell.firstChild;
          if (
            child.nodeType === Node.ELEMENT_NODE
            && (child.querySelector('picture, img') || child.matches('picture, img'))
          ) {
            child.remove();
          } else if (child.textContent && child.textContent.trim() !== '') {
            bodyWrapper.append(child);
          } else {
            child.remove();
          }
        }
        return;
      }

      while (cell.firstChild) {
        bodyWrapper.append(cell.firstChild);
      }
    });

    bodyWrapper.querySelectorAll('a').forEach((link) => {
      link.classList.add('cards-card-link');
      if (!link.textContent.trim()) {
        link.textContent = bodyWrapper.textContent.trim() || 'View details';
      }
    });

    if (imageWrapper) {
      li.append(imageWrapper);
    }

    if (bodyWrapper.childNodes.length > 0) {
      li.append(bodyWrapper);
    }

    if (li.childNodes.length > 0) {
      ul.append(li);
    }
  });

  block.replaceChildren(ul);

  if (block.classList.contains('four-col')) {
    const cards = [...ul.querySelectorAll(':scope > li')];
    setupPagination(block, ul, cards, 4);
  }
}