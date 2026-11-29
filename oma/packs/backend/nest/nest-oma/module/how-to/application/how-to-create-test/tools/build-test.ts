#!/usr/bin/env ts-node
/**
 * Builder: build-test (local how-to-create-test)
 * en: Deterministic builder. Constructs a co-located unit spec for a use-case:
 *     `<target>.spec.ts` (or `<use-case>.use-case.spec.ts`) with describe/it scaffold,
 *     mocked repository port (findById/findAll/save/delete) and optional EventEmitter2.
 *     Idempotent, non-destructive。
 * es: Builder determinista. Construye un spec unitario co-localizado para un use-case
 *     con describe/it, mock del port del repositorio y EventEmitter2 opcional.
 * USAGE: ts-node build-test.ts --module-dir <abs> --target <abs|rel file.ts> --class <ClassName>
 *        [--deps repo,eventEmitter]  [--action create|audit|fix]
 * EXIT:  0 = PASS (create/fix always pass; audit only if every artifact conforms), 1 = FAIL
 */
import * as fs from 'fs';
import * as path from 'path';
import { applyArtifact, arg, biling, finish, jdoc, kebabToPascal, toolAction } from '../../../lib/tsgen';

const action = toolAction(process.argv.slice(2));
const moduleDir = arg(process.argv.slice(2), 'module-dir');
const targetArg = arg(process.argv.slice(2), 'target');
const cls = arg(process.argv.slice(2), 'class');
const depsArg = arg(process.argv.slice(2), 'deps');

if (!moduleDir || !targetArg || !cls) {
  console.error('USAGE: build-test.ts --module-dir <abs> --target <file> --class <ClassName> [--deps repo,eventEmitter]');
  process.exit(1);
}

const target = path.isAbsolute(targetArg) ? targetArg : path.join(moduleDir, targetArg);
if (!fs.existsSync(target)) {
  console.error(`target not found: ${target}`);
  process.exit(1);
}

const deps = depsArg ? depsArg.split(',').map(s => s.trim()).filter(Boolean) : ['repo'];
const mocks = deps.map(d => {
  switch (d) {
    case 'repo': return `const mockRepo = { findById: jest.fn(), findAll: jest.fn(), save: jest.fn(), delete: jest.fn() };`;
    case 'eventEmitter': return `const mockEventEmitter = { emit: jest.fn() };`;
    default: return `const mock${ucFirst(d)} = {};`;
  }
}).join('\n');
const ctorArgs = deps.map(d => `mock${ucFirst(d)} as any`).join(', ');
const rel = path.relative(path.dirname(target), target).replace(/\\/g, '/').replace(/\.ts$/, '');
const spec = path.join(path.dirname(target), `${path.basename(target).replace(/\.ts$/, '')}.spec.ts`);

const content = `${jdoc([
  biling(`Unit tests for ${cls}`, `Tests unitarios de ${cls}`),
])}
import { ${cls} } from './${rel}';

describe('${cls}', () => {
  let useCase: ${cls};
${mocks}

  beforeEach(() => {
    jest.clearAllMocks();
    useCase = new ${cls}(${ctorArgs});
  });

  it('should execute the happy path', async () => {
    mockRepo.findById.mockResolvedValue({ id: 'id-1', recordStatus: 'ACTIVE' });
    mockRepo.save.mockResolvedValue({ id: 'id-1', recordStatus: 'ACTIVE' });
    const result = await useCase.execute('id-1' as any);
    expect(result).toBeDefined();
  });

  it('should throw NotFoundError when the aggregate is missing', async () => {
    mockRepo.findById.mockResolvedValue(null);
    await expect(useCase.execute('missing' as any)).rejects.toThrow('not found');
  });
});
`;

const ok = applyArtifact(action, spec, content);
console.log('Verify with check-use-case-spec');
finish(ok);

function ucFirst(s: string): string { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }