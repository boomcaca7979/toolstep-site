// Minimal, escaping Markdown renderer for published guide pages. Raw HTML in
// the source Markdown is always escaped (never emitted), matching the preview
// API's safety model while supporting the block/inline syntax used by guides.

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

export function slugifyHeading(text) {
  return String(text)
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '-');
}

function safeHref(href) {
  const value = String(href).trim();
  if (/^(https?:\/\/|mailto:|\/|#)/.test(value)) return value;
  return null;
}

function applyEmphasis(text) {
  let result = text;
  // Bold first, then italic; text is already HTML-escaped.
  result = result.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  result = result.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g, '$1<em>$2</em>');
  return result;
}

function renderInline(source) {
  let text = escapeHtml(String(source));
  const placeholders = [];
  const stash = (html) => {
    const token = `\uE000${placeholders.length}\uE001`;
    placeholders.push(html);
    return token;
  };
  // Inline code spans are protected from every other rule.
  text = text.replace(/`([^`]+)`/g, (_match, code) => stash(`<code>${code}</code>`));
  // Links and inline images. Only safe schemes/relative paths are linkified.
  text = text.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (match, alt, src) => {
    const href = safeHref(src);
    if (!href) return match;
    return stash(`<img src="${href}" alt="${alt}" loading="lazy">`);
  });
  text = text.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (match, label, href) => {
    const safe = safeHref(href);
    if (!safe) return match;
    return stash(`<a href="${safe}" rel="noopener noreferrer">${applyEmphasis(label)}</a>`);
  });
  text = applyEmphasis(text);
  // Restore placeholders (they may contain nested token references only once).
  for (let i = placeholders.length - 1; i >= 0; i -= 1) {
    text = text.split(`\uE000${i}\uE001`).join(placeholders[i]);
  }
  return text;
}

const cellsOf = (row) =>
  row
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim());

function renderTable(rows) {
  const header = cellsOf(rows[0]);
  const body = rows.slice(2).map(cellsOf);
  const headHtml = header.map((cell) => `<th>${renderInline(cell)}</th>`).join('');
  const bodyHtml = body
    .map((row) => `<tr>${row.map((cell) => `<td>${renderInline(cell)}</td>`).join('')}</tr>`)
    .join('\n');
  return `<div class="table-wrap"><table><thead><tr>${headHtml}</tr></thead><tbody>${bodyHtml}</tbody></table></div>`;
}

export function renderGuideMarkdown(markdown, options = {}) {
  const { skipFirstH1 = true } = options;
  const lines = String(markdown).replace(/\r\n/g, '\n').split('\n');
  const out = [];
  let paragraph = [];
  let listType = null;
  let inCode = false;
  let codeLines = [];
  let skippedH1 = false;

  const flushParagraph = () => {
    if (paragraph.length) {
      out.push(`<p>${renderInline(paragraph.join(' '))}</p>`);
      paragraph = [];
    }
  };
  const closeList = () => {
    if (listType) {
      out.push(listType === 'ol' ? '</ol>' : '</ul>');
      listType = null;
    }
  };

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    const trimmed = line.trim();
    if (trimmed.startsWith('```')) {
      if (inCode) {
        out.push(`<pre><code>${escapeHtml(codeLines.join('\n'))}</code></pre>`);
        codeLines = [];
        inCode = false;
      } else {
        flushParagraph();
        closeList();
        inCode = true;
      }
      continue;
    }
    if (inCode) {
      codeLines.push(line);
      continue;
    }
    if (!trimmed) {
      flushParagraph();
      closeList();
      continue;
    }
    if (trimmed.startsWith('|') && i + 1 < lines.length && /^\s*\|?[\s:|-]+\|?\s*$/.test(lines[i + 1]) && lines[i + 1].includes('-')) {
      flushParagraph();
      closeList();
      const rows = [trimmed, lines[i + 1].trim()];
      i += 2;
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(lines[i].trim());
        i += 1;
      }
      i -= 1;
      out.push(renderTable(rows));
      continue;
    }
    const image = trimmed.match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/);
    if (image) {
      flushParagraph();
      closeList();
      const href = safeHref(image[2]);
      if (!href) {
        out.push(`<p>${escapeHtml(trimmed)}</p>`);
      } else {
        const alt = escapeHtml(image[1]);
        out.push(`<figure><img src="${href}" alt="${alt}" loading="lazy"><figcaption>${alt}</figcaption></figure>`);
      }
      continue;
    }
    const heading = trimmed.match(/^(#{1,6})\s+(.*)$/);
    if (heading) {
      flushParagraph();
      closeList();
      const level = heading[1].length;
      if (level === 1 && skipFirstH1 && !skippedH1) {
        skippedH1 = true;
        continue;
      }
      skippedH1 = true;
      const raw = heading[2].trim();
      const id = slugifyHeading(raw);
      out.push(`<h${level} id="${escapeHtml(id)}">${renderInline(raw)}</h${level}>`);
      continue;
    }
    if (trimmed.startsWith('> ')) {
      flushParagraph();
      closeList();
      const quote = [];
      while (i < lines.length && lines[i].trim().startsWith('> ')) {
        quote.push(lines[i].trim().slice(2));
        i += 1;
      }
      i -= 1;
      out.push(`<blockquote><p>${renderInline(quote.join(' '))}</p></blockquote>`);
      continue;
    }
    const unordered = trimmed.match(/^[-*]\s+(.*)$/);
    const ordered = trimmed.match(/^\d+\.\s+(.*)$/);
    if (unordered || ordered) {
      flushParagraph();
      const wanted = ordered ? 'ol' : 'ul';
      if (listType !== wanted) {
        closeList();
        out.push(wanted === 'ol' ? '<ol>' : '<ul>');
        listType = wanted;
      }
      out.push(`<li>${renderInline((unordered ?? ordered)[1])}</li>`);
      continue;
    }
    paragraph.push(trimmed);
  }
  if (inCode) out.push(`<pre><code>${escapeHtml(codeLines.join('\n'))}</code></pre>`);
  flushParagraph();
  closeList();
  return out.join('\n');
}
