export default function decorate(block) {
  const rows = [...block.children];

  const heroMedia = document.createElement('div');
  heroMedia.className = 'hero-media';

  const heroContent = document.createElement('div');
  heroContent.className = 'hero-content';

  rows.forEach((row) => {
    const cells = [...row.children];
    if (!cells.length) return;

    const label = cells.length >= 2 ? cells[0].textContent.trim().toLowerCase() : '';
    const valueCell = cells.length >= 2 ? cells[1] : cells[0];

    const picture = valueCell.querySelector('picture') || row.querySelector('picture');
    const img = !picture ? (valueCell.querySelector('img') || row.querySelector('img')) : null;

    if (label === 'image' || picture || img) {
      if (picture) {
        heroMedia.append(picture);
      } else if (img) {
        heroMedia.append(img);
      }
      return;
    }

    if (label === 'heading') {
      const h1 = document.createElement('h1');
      h1.className = 'hero-heading';
      h1.textContent = valueCell.textContent.trim();
      heroContent.append(h1);
      return;
    }

    if (label === 'description') {
      const p = document.createElement('p');
      p.className = 'hero-description';
      p.textContent = valueCell.textContent.trim();
      heroContent.append(p);
      return;
    }

    if (label === 'cta') {
      const link = valueCell.querySelector('a');
      const cta = document.createElement('a');
      cta.className = 'hero-cta button';
      cta.href = link ? link.getAttribute('href') : '#';
      cta.textContent = link ? link.textContent.trim() : valueCell.textContent.trim();
      if (link?.target) {
        cta.target = link.target;
      }
      heroContent.append(cta);
    }
  });

  const children = [];
  if (heroMedia.childNodes.length) children.push(heroMedia);
  if (heroContent.childNodes.length) children.push(heroContent);

  block.replaceChildren(...children);
}