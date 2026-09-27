#!/usr/bin/env ts-node
/**
 * Tool: check-lifecycle-registry
 * en: Verifies that a module uses the LifecycleRegistry pattern instead of
 *     individual lifecycle use-case wrapper files. Checks:
 *     - Module file imports LifecycleRegistryModule or LifecycleRegistry
 *     - Module implements OnModuleInit
 *     - onModuleInit() calls registry.register() with correct config
 *     - No orphaned lifecycle use-case files remain in lifecycle/ directories
 * es: Verifica que un módulo use el patrón LifecycleRegistry en lugar de
 *     archivos wrapper individuales de lifecycle use-cases.
 * USAGE: ts-node check-lifecycle-registry.ts <module-root>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';
import * as path from 'path';

const moduleRoot = process.argv[2];
if (!moduleRoot) { console.error('USAGE: check-lifecycle-registry.ts <module-root>'); process.exit(2); }
if (!fs.existsSync(moduleRoot)) { console.log(`FAIL: module root not found: ${moduleRoot}`); process.exit(1); }

// Find the module file (*.module.ts in root)
const moduleFile = fs.readdirSync(moduleRoot).find(f => /\.module\.ts$/.test(f));
if (!moduleFile) {
  console.log('FAIL: no .module.ts file found in module root.');
  process.exit(1);
}

const moduleContent = fs.readFileSync(path.join(moduleRoot, moduleFile), 'utf8');

// Check 1: Module imports or uses LifecycleRegistry
const hasRegistryImport = /LifecycleRegistry|LifecycleRegistryModule|lifecycle-registry/.test(moduleContent);
if (!hasRegistryImport) {
  console.log('FAIL: module does not import or reference LifecycleRegistry.');
  process.exit(1);
}

// Check 2: Module implements OnModuleInit (for registry.register() call)
const hasOnModuleInit = /implements\s+.*OnModuleInit|OnModuleInit\s*\{/.test(moduleContent);
if (!hasOnModuleInit) {
  // Some modules may use @Module({ imports: [LifecycleRegistryModule.forFeature(...)] }) instead
  const hasForFeature = /LifecycleRegistryModule\.forFeature/.test(moduleContent);
  if (!hasForFeature) {
    console.log('FAIL: module does not implement OnModuleInit or use LifecycleRegistryModule.forFeature().');
    process.exit(1);
  }
}

// Check 3: onModuleInit contains registry.register() call
if (hasOnModuleInit) {
  const onInitMatch = moduleContent.match(/onModuleInit\s*\(\s*\)\s*\{([\s\S]*?)\n\s*\}/);
  if (onInitMatch) {
    if (!/registry\.register\s*\(/.test(onInitMatch[1]) && !/this\.registry\.register/.test(onInitMatch[1])) {
      console.log('FAIL: onModuleInit() does not call registry.register().');
      process.exit(1);
    }
  }
}

// Check 4: No orphaned lifecycle use-case files
const lifecycleDir = path.join(moduleRoot, 'application', 'use-cases', 'lifecycle');
if (fs.existsSync(lifecycleDir)) {
  const entries = fs.readdirSync(lifecycleDir, { recursive: true });
  const useCaseFiles = entries.filter(e => typeof e === 'string' && /\.use-case\.ts$/.test(e) && !e.endsWith('.spec.ts'));
  if (useCaseFiles.length > 0) {
    console.log(`FAIL: orphaned lifecycle use-case files found: ${useCaseFiles.join(', ')}. Delete them — lifecycle is handled by registry.`);
    process.exit(1);
  }
}

console.log('PASS: module uses LifecycleRegistry pattern — no lifecycle wrapper files needed.');
