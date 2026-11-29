import { readFileSync } from 'node:fs';
import { parseYaml } from './yaml-lite.mjs';

function toList(value) {
  if (Array.isArray(value)) return value.map((v) => String(v).trim()).filter(Boolean);
  return String(value ?? '')
    .split(/\s+/)
    .map((v) => v.trim())
    .filter(Boolean);
}

/**
 * Load and normalize a vocabulary file. Accepts the A1 shape where the words of
 * each family are written as an inline, space-separated list.
 */
export function loadVocab(file) {
  const raw = parseYaml(readFileSync(file, 'utf8'));
  const vocab = {
    schemaVersion: raw.schemaVersion ?? 1,
    barrel: typeof raw.barrel === 'string' ? raw.barrel : null,
    verbs: toList(raw.verbs),
    types: toList(raw.types),
    markers: toList(raw.markers),
    flow: toList(raw.flow),
  };
  validateVocab(vocab);
  return vocab;
}

export function validateVocab(vocab) {
  for (const family of ['verbs', 'types', 'markers', 'flow']) {
    if (!Array.isArray(vocab[family]) || vocab[family].length === 0) {
      throw new Error(`vocab: family "${family}" is empty`);
    }
    for (const word of vocab[family]) {
      if (!/^[A-Z][A-Z_]*$/.test(word)) {
        throw new Error(`vocab: "${word}" in "${family}" is not UPPERCASE + snake_case`);
      }
    }
  }
  return vocab;
}

export function isVerb(vocab, token) {
  return vocab.verbs.includes(token);
}

export function isMarker(vocab, token) {
  return vocab.markers.includes(token);
}

export function isFlow(vocab, token) {
  return vocab.flow.includes(token);
}
