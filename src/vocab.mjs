// vocab.mjs — the ADL vocabulary.
//
// The official words live in `02-language/vocab.base.yaml` (the single source of
// truth). The engine only loads and normalizes them; it never legislates meaning.
// A consumer may pass a wider vocabulary file, but a file may never redefine the
// base grammar (the accepted-parent rules are structural, in `adl.mjs`).

import { readFileSync } from 'node:fs';
import { parseYaml } from './datalite.mjs';

function toList(value) {
  if (value == null) return [];
  if (Array.isArray(value)) return value.map(String);
  return String(value).split(/\s+/).filter(Boolean);
}

export function normalizeVocab(raw) {
  const r = raw && typeof raw === 'object' ? raw : {};
  return {
    schemaVersion: r.schemaVersion ?? 1,
    blocks: toList(r.blocks),
    leaves: toList(r.leaves),
    directives: toList(r.directives),
    flow: toList(r.flow),
    areas: toList(r.areas),
    roots: toList(r.roots),
  };
}

export function loadVocabText(text) {
  return normalizeVocab(parseYaml(text));
}

export function loadVocab(file) {
  return loadVocabText(readFileSync(file, 'utf8'));
}
