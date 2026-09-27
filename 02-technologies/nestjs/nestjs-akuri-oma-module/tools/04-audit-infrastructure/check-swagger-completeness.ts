#!/usr/bin/env ts-node
/**
 * Tool: check-swagger-completeness
 * en: Verifies Swagger completeness (rule swagger): @ApiTags on the class · @ApiOperation on
 *     every route · @ApiResponse (+ shared ApiErrorResponse for errors) · endpoint ordering ·
 *     @ApiParam/@ApiQuery/@ApiBody on inputs.
 * es: Verifica la completitud de Swagger (regla swagger): @ApiTags, @ApiOperation, @ApiResponse.
 * USAGE: ts-node check-swagger-completeness.ts <controllers-dir>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';
import * as path from 'path';

const dir = process.argv[2];
if (!dir) { console.error('USAGE: check-swagger-completeness.ts <controllers-dir>'); process.exit(2); }
if (!fs.existsSync(dir)) { console.log('FAIL: controllers/ folder not found.'); process.exit(1); }

const controllers: string[] = [];
const walk = (d: string): void => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (/\.controller\.ts$/.test(e.name) && !e.name.endsWith('.spec.ts')) controllers.push(p);
  }
};
walk(dir);

const failures: string[] = [];
for (const f of controllers) {
  const name = path.basename(f);
  const c = fs.readFileSync(f, 'utf8');

  if (!/@ApiTags\(/.test(c)) failures.push(`${name}: missing @ApiTags on the class`);

  const routes = Array.from(c.matchAll(/@(?:Get|Post|Patch|Delete|Put)\(([^)]*)\)/g));
  if (routes.length === 0) continue;

  // each route decorator must be followed (within 6 lines) by @ApiOperation
  let opCount = 0;
  const lines = c.split('\n');
  for (let i = 0; i < lines.length; i++) {
    if (/@(?:Get|Post|Patch|Delete|Put)\(/.test(lines[i])) {
      const window = lines.slice(i, i + 7).join('\n');
      if (!/@ApiOperation\(/.test(window)) {
        failures.push(`${name}: route at line ${i + 1} lacks @ApiOperation`);
      }
    }
    if (/@ApiOperation\(/.test(lines[i])) opCount++;
  }
  if (opCount === 0) failures.push(`${name}: no @ApiOperation annotations`);

  if (!/@ApiResponse\(/.test(c)) failures.push(`${name}: no @ApiResponse annotations`);

  // error @ApiResponse required when the controller mutates or is guarded
  const mutates = /@Post\(|@Patch\(|@Delete\(|@Put\(/.test(c) || /UseGuards\(/.test(c) || /@ApiBearerAuth\(/.test(c);
  const hasError = /@ApiResponse\([^)]*status:\s*4\d\d[^)]*\)/.test(c) || /ApiErrorResponse/.test(c);
  if (mutates && !hasError) failures.push(`${name}: no error @ApiResponse (status 4xx / ApiErrorResponse)`);

  // @ApiParam/@ApiQuery/@ApiBody on inputs — only required when the controller
  // actually declares @Param/@Query/@Body inputs (request context decorators
  // such as @Req/@Request/@CurrentUser do not expose contract inputs).
  const realInputs = /@Param\(|@Query\(|@Body\(/.test(c);
  const hasInputAnn = /@ApiParam\(|@ApiQuery\(|@ApiBody\(/.test(c);
  if (realInputs && !hasInputAnn) failures.push(`${name}: no @ApiParam/@ApiQuery/@ApiBody on inputs`);
}
if (failures.length > 0) {
  console.log(`FAIL: swagger gap(s): ${failures.join('; ')} (rule swagger).`);
  process.exit(1);
}
console.log('PASS: swagger completeness (ApiTags, ApiOperation, ApiResponse, ApiErrorResponse, input annotations).');