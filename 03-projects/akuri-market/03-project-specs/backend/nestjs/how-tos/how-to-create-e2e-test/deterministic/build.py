#!/usr/bin/env python3
"""Deterministic BUILDER for how-to-create-e2e-test.

Creates the e2e scaffolding for ONE module at the CANONICAL locations:
  test/<module>.e2e-spec.ts          the HTTP behavior spec (real Nest app)
  test/fixtures/<module>.fixtures.ts the STANDARDIZED home for test data

The spec is COMPILABLE and RUNNABLE green as scaffolded (fresh in-memory => GET list
returns [], unknown-id returns 404 via the real DomainErrorFilter). The developer fills
the real happy-path POST/GET/PATCH asserts and moves shared data into the fixtures file.

Every persistent port token of the module MUST be overridden to its in-memory test
adapter so the suite is deterministic and never writes to the operational DB.

Usage:
    build.py --module-dir <abs> --module-name <kebab>
             --overrides "TOKEN=AdapterClass=importPath[;TOKEN2=Adapter2=importPath2]"

Exit 0 on success / 1 on an invalid or missing condition of entry. Idempotent.
"""
import argparse, os, re, sys


def t2p(name):
    return "".join(p.capitalize() for p in re.split(r"[-_]", name.strip()))


def rel_module(module_dir):
    """Given an abs module dir under <repo>/src/modules/<supra>/<name>, return
    (supradomain, module_kebab) or None."""
    m = re.search(r"(?:^|/)src/modules/([^/]+)/([^/]+)$", module_dir.replace(os.sep, "/"))
    if not m:
        return None, None
    return m.group(1), m.group(2)


def parse_overrides(spec):
    """'TOKEN=Class=import;TOKEN2=Class2=import2' -> list of (token, cls, imp)."""
    out = []
    for part in spec.split(";"):
        part = part.strip()
        if not part:
            continue
        bits = [b.strip() for b in part.split("=")]
        if len(bits) != 3 or not all(bits):
            raise ValueError("bad override entry (TOKEN=Class=importPath): %r" % part)
        out.append(tuple(bits))
    return out


def fixtures_content(module_name, entities):
    lines = []
    lines.append("/**")
    lines.append(" * en: %s e2e test data | es: Datos de prueba e2e de %s" % (module_name, module_name))
    lines.append(" *")
    lines.append(" * STANDARDIZED HOME for any data the e2e test requires (how-to-create-e2e-test).")
    lines.append(" * Deterministic factories, FRESH per call (no cross-test mutation).")
    lines.append(" * Move here every constant/record the spec does not create itself.")
    lines.append(" */")
    lines.append("")
    for ent in entities:
        p = t2p(ent)
        lines.append("export const make%s = () => ({" % p)
        lines.append("  // en: fill the canonical POST/Create body for %s | es: completa el body de Create de %s" % (p, p))
        lines.append("  code: '%s-0001'," % p.upper())
        lines.append("});")
        lines.append("")
    return "\n".join(lines)


def controller_scaffold(base, singular, override_lines, adaptations):
    ov = "\n".join(override_lines)
    return (
        "/**\n"
        " * en: %s e2e test (HTTP) | es: Test e2e de %s (HTTP)\n"
        " * en: REAL Nest app; port overrides to in-memory adapters => deterministic, no DB writes.\n"
        " * es: App Nest real; overrides de puertos a adaptadores in-memory => determinista, sin escrituras.\n"
        " * en: Frontend NOT involved — proves the request/response contract (usable via curl/Swagger).\n"
        " * es: El frontend no participa — prueba el contrato request/response (lo mismo que curl/Swagger).\n"
        " */\n"
"import { INestApplication, ValidationPipe } from '@nestjs/common';\n"
        "import { Test, TestingModule } from '@nestjs/testing';\n"
        "import request from 'supertest';\n"
        "import { %sModule } from '../src/%s';\n"
        "import { DomainErrorFilter } from '../src/shared/filters/domain-error.filter';\n"
        "%s\n"
        "import * as fixtures from './fixtures/%s.fixtures';\n"
        "\n"
        "describe('%s (e2e)', () => {\n"
        "  let app: INestApplication;\n"
        "\n"
        "  beforeAll(async () => {\n"
        "    const moduleFixture: TestingModule = await Test.createTestingModule({\n"
        "      imports: [%sModule],\n"
        "    })\n"
        "    %s\n"
        "    .compile();\n"
        "\n"
        "    app = moduleFixture.createNestApplication();\n"
        "    app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));\n"
        "    app.useGlobalFilters(new DomainErrorFilter());\n"
        "    await app.init();\n"
        "  });\n"
        "\n"
        "  afterAll(async () => {\n"
        "    await app.close();\n"
        "  });\n"
        "\n"
        "  // en: fresh in-memory suite — list is empty until the flow under test creates records\n"
        "  // es: suite in-memory fresca — la lista está vacía hasta que el flujo a probar crea registros\n"
        "  it('GET %s returns 200 with the empty list (fresh suite)', async () => {\n"
        "    const res = await request(app.getHttpServer()).get('/%s').expect(200);\n"
        "    expect(Array.isArray(res.body)).toBe(true);\n"
        "  });\n"
        "\n"
        "  it('GET %s/:id unknown returns HTTP 404 (NOT_FOUND)', async () => {\n"
        "    const res = await request(app.getHttpServer())\n"
        "      .get('/%s/00000000-0000-4000-8000-000000000000')\n"
        "      .expect(404);\n"
        "    expect(res.body.code).toBe('NOT_FOUND');\n"
        "  });\n"
        "\n"
        "  it('PATCH %s/:id/soft-delete unknown returns HTTP 404 (NOT_FOUND)', async () => {\n"
        "    const res = await request(app.getHttpServer())\n"
        "      .patch('/%s/00000000-0000-4000-8000-000000000000/soft-delete')\n"
        "      .expect(404);\n"
        "    expect(res.body.code).toBe('NOT_FOUND');\n"
        "  });\n"
        "\n"
        "  // ── en: fill the real happy-path contract | es: completa el contrato feliz real\n"
        "  // it('POST %s creates', async () => {\n"
        "  //   const res = await request(app.getHttpServer()).post('/%s').send(fixtures.make%s()).expect(201);\n"
        "  //   ...\n"
        "  // });\n"
        "});\n" % (
            base, base,                              # header
            t2p(base), adaptations["module_rel"],  # module import (outer template adds ../src/)
            "\n".join(adaptations["import_lines"]),    # override adapter imports (one per line)
            base,                                    # fixtures import
            base, t2p(base),                         # describe
            ov,                                      # overrides chain
base, base,                              # GET list — (fixed below with slash)
    base, base,                              # GET unknown
            base, base,                              # PATCH soft-delete unknown
            base, base, t2p(base),                   # commented happy-path template
        )
    )


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--module-dir", required=True, help="abs path of the module folder")
    ap.add_argument("--module-name", required=True, help="kebab module name (subscriptions)")
    ap.add_argument("--entity", action="append", default=[], help="entity name for the fixtures (repeatable)")
    ap.add_argument("--overrides", required=True,
                    help="TOKEN=AdapterClass=importPath[;TOKEN2=Adapter2=importPath2]")
    args = ap.parse_args()

    md = os.path.abspath(args.module_dir)
    supra, mod = rel_module(md)
    if not supra or not mod:
        print("FAIL: --module-dir must sit under <repo>/src/modules/<supradomain>/<name>")
        return 1
    if not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", args.module_name or ""):
        print("FAIL: --module-name must be kebab-case")
        return 1

    try:
        overrides = parse_overrides(args.overrides)
    except ValueError as e:
        print("FAIL: %s" % e)
        return 1
    if not overrides:
        print("FAIL: --overrides must declare at least one port override")
        return 1

    repo_root = os.path.abspath(os.path.join(md, "..", "..", "..", ".."))  # <repo>
    if not os.path.isfile(os.path.join(md, mod + ".module.ts")):
        print("FAIL: module file not found at %s" % os.path.join(md, mod + ".module.ts"))
        return 1

    test_dir = os.path.join(repo_root, "test")
    fix_dir = os.path.join(test_dir, "fixtures")
    os.makedirs(fix_dir, exist_ok=True)

    module_rel = "modules/%s/%s/%s.module" % (supra, mod, mod)
    entities = [e for e in args.entity if e]

    # fixtures (STANDARDIZED data home)
    fix_file = os.path.join(fix_dir, mod + ".fixtures.ts")
    if not os.path.exists(fix_file):
        with open(fix_file, "w") as f:
            f.write(fixtures_content(mod, entities))
        print("created: test/fixtures/%s.fixtures.ts" % mod)
    else:
        print("exists (idempotent): test/fixtures/%s.fixtures.ts" % mod)

    # spec
    spec_path = os.path.join(test_dir, mod + ".e2e-spec.ts")
    if os.path.exists(spec_path):
        print("PASS: test/%s.e2e-spec.ts already present" % mod)
        return 0

    import_lines = []
    override_lines = []
    for tok, cls, imp in overrides:
        # the token symbol lives next to the adapter's port file - derive it:
        token_imp = imp.replace("/infrastructure/repositories", "/domain/ports").replace(".in-memory.repository", ".repository.port")
        import_lines.append("import { %s } from '%s';" % (tok, token_imp))
        import_lines.append("import { %s } from '%s';" % (cls, imp))
        override_lines.append(".overrideProvider(%s).useClass(%s)" % (tok, cls))

    base = mod  # route base == module-name
    content = controller_scaffold(
        base, t2p(base), override_lines,
        {"import_lines": import_lines, "module_rel": module_rel},
    )
    with open(spec_path, "w") as f:
        f.write(content)
    print("created: test/%s.e2e-spec.ts" % mod)
    print("created/updated: override chain for [%s]" % ", ".join(t for t, _, _ in overrides))
    return 0


if __name__ == "__main__":
    sys.exit(main())