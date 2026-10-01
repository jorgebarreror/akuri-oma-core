// datalite.mjs — zero-dependency loader for the data layer and for small YAML
// vocabularies. The data layer is separated from the design: sketches only
// reference `data.<path>` variables, never literals. Values live in JSON or in a
// small YAML subset (nested maps, `- ` sequences, scalars, comments, quotes).

function scalar(raw) {
  const v = raw.trim();
  if (v === '' || v === '~' || v === 'null') return null;
  if (v === 'true') return true;
  if (v === 'false') return false;
  if (/^-?\d+$/.test(v)) return Number(v);
  if (/^-?\d+\.\d+$/.test(v)) return Number(v);
  if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
    return v.slice(1, -1);
  }
  return v;
}

function stripComment(line) {
  let out = '';
  let quote = null;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (quote) {
      if (ch === quote) quote = null;
      out += ch;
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

function indentOf(line) {
  const m = /^(\s*)/.exec(line);
  return m[1].replace(/\t/g, '  ').length;
}

function parseBlock(lines, start, parentIndent) {
  const map = {};
  const seq = [];
  let i = start;
  let mode = null;
  let blockIndent = null;
  while (i < lines.length) {
    const line = stripComment(lines[i]);
    if (line.trim() === '') {
      i += 1;
      continue;
    }
    const ind = indentOf(line);
    if (ind <= parentIndent) break;
    if (blockIndent === null) blockIndent = ind;
    if (ind !== blockIndent) throw new Error(`line ${i + 1}: unexpected indentation`);
    const body = line.slice(ind);

    if (body === '-' || body.startsWith('- ')) {
      mode = 'seq';
      const item = body === '-' ? '' : body.slice(2).trim();
      if (item !== '' && !/:\s|:$/.test(item)) {
        seq.push(scalar(item));
        i += 1;
        continue;
      }
      const itemLines = [`${' '.repeat(blockIndent + 2)}${item}`];
      let j = i + 1;
      while (j < lines.length) {
        const cont = stripComment(lines[j]);
        if (cont.trim() === '') {
          j += 1;
          continue;
        }
        if (indentOf(cont) <= blockIndent) break;
        itemLines.push(cont);
        j += 1;
      }
      const [value] = parseBlock(itemLines, 0, blockIndent + 1);
      seq.push(value);
      i = j;
      continue;
    }

    if (mode === 'seq') throw new Error(`line ${i + 1}: mixed sequence and map`);
    mode = 'map';
    const at = body.indexOf(':');
    if (at < 0) throw new Error(`line ${i + 1}: expected key: value`);
    const key = body.slice(0, at).trim();
    const rest = body.slice(at + 1).trim();
    if (rest !== '') {
      map[key] = scalar(rest);
      i += 1;
      continue;
    }
    const [value, next] = parseBlock(lines, i + 1, blockIndent);
    map[key] = value;
    i = next;
  }
  return [mode === 'seq' ? seq : map, i];
}

export function parseYaml(text) {
  const lines = String(text).split(/\r?\n/);
  const [value] = parseBlock(lines, 0, -1);
  return value;
}

export function loadData(text, filePath = '') {
  if (/\.json$/i.test(filePath)) return JSON.parse(text);
  return parseYaml(text);
}

export function getPath(obj, dotted) {
  const parts = String(dotted).split('.').filter(Boolean);
  let cur = obj;
  for (const part of parts) {
    if (cur == null) return undefined;
    cur = cur[part];
  }
  return cur;
}
