/**
 * condition.mjs — evaluates the engine condition dialect.
 *
 *   condition := comparison | exists
 *   comparison := operand ( "==" | "!=" ) operand
 *   exists     := "EXISTS" token
 *   operand    := "RESULT" | variable | number | 'quoted' | bare-string
 */

function unquote(token) {
  if (
    (token.startsWith('"') && token.endsWith('"')) ||
    (token.startsWith("'") && token.endsWith("'"))
  ) {
    return token.slice(1, -1);
  }
  return null;
}

function resolveOperand(token, vars) {
  const quoted = unquote(token);
  if (quoted !== null) return quoted;
  if (/^result$/i.test(token)) return vars.RESULT ?? '';
  if (/^-?\d+(\.\d+)?$/.test(token)) return Number(token);
  if (Object.prototype.hasOwnProperty.call(vars, token)) return vars[token];
  return token;
}

export function evaluateCondition(condition, vars = {}) {
  const expr = String(condition ?? '').trim();
  if (!expr) throw new Error('condition: empty');

  const exists = /^EXISTS\s+(.+)$/i.exec(expr);
  if (exists) {
    const key = exists[1].trim();
    const value = Object.prototype.hasOwnProperty.call(vars, key) ? vars[key] : undefined;
    return value !== undefined && value !== null && String(value) !== '';
  }

  const m = /^(.+?)\s*(==|!=)\s*(.+)$/.exec(expr);
  if (!m) throw new Error(`condition: cannot parse "${expr}"`);

  const left = resolveOperand(m[1].trim(), vars);
  const right = resolveOperand(m[3].trim(), vars);

  let equal;
  if (typeof left === 'number' && typeof right === 'number') {
    equal = left === right;
  } else {
    equal = String(left) === String(right);
  }
  return m[2] === '==' ? equal : !equal;
}
