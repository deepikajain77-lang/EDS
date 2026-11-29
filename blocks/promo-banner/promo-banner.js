export default function decorate(block) {
  const rows = [...block.children];
  if (!rows.length) return;
  const data = {};
  rows.forEach((row) => {
    const cells = [...row.children];
    if (cells.length < 2) return;
    const key = cells[0].textContent.trim().toLowerCase();
    const valueCell = cells[1];
    if (key === 'heading') {
      data.headingText = valueCell.textContent.trim();
    } else if (key === 'description') {
      data.descriptionNodes = [...valueCell.childNodes];
    } else if (key === 'cta') {
      const link = valueCell.querySelector('a');
      if (link) {
        data.ctaLink = link;
        if (!data.ctaLink.textContent.trim()) {
          data.ctaLink.textContent = 'Learn more';
        }
      } else {
        const text = valueCell.textContent.trim();
        if (text) {
          const fallbackLink = document.createElement('a');
          fallbackLink.href = '#';
          fallbackLink.textContent = text;
          data.ctaLink = fallbackLink;
        }
      }
    } else if (key === 'image') {
      data.picture = valueCell.querySelector('picture');
      data.img = valueCell.querySelector('img');
    }
  });

  const contentCol = document.createElement('div');
  contentCol.className = 'promo-banner-content';

  if (data.headingText) {
    const heading = document.createElement('h2');
    heading.className = 'promo-banner-heading';
    heading.textContent = data.headingText;
    contentCol.append(heading);
  }

  if (data.descriptionNodes && data.descriptionNodes.length > 0) {
    const descWrapper = document.createElement('div');
    descWrapper.className = 'promo-banner-description';
    data.descriptionNodes.forEach((node) => descWrapper.append(node));
    contentCol.append(descWrapper);
  }
  if (data.ctaLink) {
    data.ctaLink.classList.add('promo-banner-cta', 'button');
    contentCol.append(data.ctaLink);
  }
  const mediaCol = document.createElement('div');
  mediaCol.className = 'promo-banner-media';
  if (data.img && !data.img.hasAttribute('alt')) {
    data.img.setAttribute('alt', data.headingText || '');
  }
  if (data.picture) {
    mediaCol.append(data.picture);
  } else if (data.img) {
    mediaCol.append(data.img);
  }
  block.replaceChildren(contentCol, mediaCol);
}