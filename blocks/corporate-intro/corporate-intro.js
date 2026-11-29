export default function decorate(block) {
  const rows = [...block.children];
  if (!rows.length) return;

  let headingText = '';
  const paragraphNodes = [];

  rows.forEach((row) => {
    const cells = [...row.children];
    if (cells.length < 2) return;

    const key = cells[0].textContent.trim().toLowerCase();
    const valueCell = cells[1];

    if (key === 'heading') {
      headingText = valueCell.textContent.trim();
    } else if (key === 'paragraph' || key === 'description' || key === 'body') {
      paragraphNodes.push(...valueCell.childNodes);
    }
  });

  const container = document.createElement('div');
  container.className = 'corporate-intro-inner';

  if (headingText) {
    const heading = document.createElement('h2');
    heading.className = 'corporate-intro-heading';
    heading.textContent = headingText;
    container.append(heading);
  }

  if (paragraphNodes.length > 0) {
    const body = document.createElement('div');
    body.className = 'corporate-intro-body';
    paragraphNodes.forEach((node) => body.append(node));
    container.append(body);
  }

  block.replaceChildren(container);
}