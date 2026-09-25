/**
 * yaml-lite — a dependency-free parser for the small YAML subset used by the
 * vocab and barrel files. It is intentionally tiny: mappings, nested blocks by
 * indentation, block lists (`- item`), inline lists (`[a, b]`), quoted scalars,
 * numbers, booleans, comments and `---` frontmatter.
 *
 * It is NOT a general YAML implementation. Unknown/complex YAML fails loudly.
 */

function stripComment(line) {
  let out = '';
  let quote = null;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (quote) {
      out += ch;
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      out += ch;
      continue;
    }
    if (ch === '#' && (i === 0 || /\s/.test(line[i - 1]))) break;
    out += ch;
  }
  return out.replace(/\s+$/, '');
}

function countIndent(line) {
  const m = /^[ \t]*/.exec(line)[0];
  if (m.includes('\t')) throw new Error('yaml-lite: tabs are not allowed for indentation');
  return m.length;
}

function scalar(value) {
  const v = value.trim();
  if (v === '') return '';
  if (v.startsWith('[') && v.endsWith(']')) {
    const inner = v.slice(1, -1).trim();
    if (inner === '') return [];
    return splitTopLevel(inner).map((x) => scalar(x));
  }
  if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
    return v.slice(1, -1);
  }
  if (/^-?\d+$/.test(v)) return Number(v);
  if (/^-?\d*\.\d+$/.test(v)) return Number(v);
  if (v === 'true') return true;
  if (v === 'false') return false;
  if (v === 'null' || v === '~') return null;
  return v;
}

function splitTopLevel(inner) {
  const parts = [];
  let depth = 0;
  let quote = null;
  let cur = '';
  for (const ch of inner) {
    if (quote) {
      cur += ch;
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") { quote = ch; cur += ch; continue; }
    if (ch === '[' || ch === '{') depth += 1;
    if (ch === ']' || ch === '}') depth -= 1;
    if (ch === ',' && depth === 0) { parts.push(cur); cur = ''; continue; }
    cur += ch;
  }
  if (cur.trim() !== '') parts.push(cur);
  return parts.map((p) => p.trim());
}

/**
 * Parse YAML text into a plain JS value.
 */
export function parseYaml(text) {
  const srcLines = String(text).split(/\r?\n/);
  const lines = [];
  for (const raw of srcLines) {
    const stripped = stripComment(raw);
    // `---` is the YAML document marker; ignore it (single-document files only).
    if (stripped.trim() === '' || stripped.trim() === '---') continue;
    lines.push({ indent: countIndent(raw), text: stripped.trim() });
  }
  if (lines.length === 0) return {};

  let i = 0;

  function parseBlock(minIndent) {
    const isList = lines[i] && lines[i].text.startsWith('- ');
    if (isList) {
      const arr = [];
      while (i < lines.length && lines[i].indent >= minIndent && lines[i].text.startsWith('- ')) {
        const itemIndent = lines[i].indent;
        const itemText = lines[i].text.slice(2).trim();
        i += 1;
        if (itemText === '' && i < lines.length && lines[i].indent > itemIndent) {
          arr.push(parseBlock(lines[i].indent));
        } else {
          arr.push(scalar(itemText));
        }
      }
      return arr;
    }

    const obj = {};
    while (i < lines.length && lines[i].indent >= minIndent) {
      const line = lines[i];
      if (line.indent > minIndent) {
        throw new Error(`yaml-lite: unexpected indent at "${line.text}"`);
      }
      const m = /^([^:]+):(.*)$/.exec(line.text);
      if (!m) throw new Error(`yaml-lite: not a mapping line: "${line.text}"`);
      const key = m[1].trim();
      const rest = m[2].trim();
      i += 1;
      if (rest === '') {
        if (i < lines.length && lines[i].indent > minIndent) {
          obj[key] = parseBlock(lines[i].indent);
        } else {
          obj[key] = '';
        }
      } else {
        obj[key] = scalar(rest);
      }
    }
    return obj;
  }

  return parseBlock(lines[0].indent);
}
