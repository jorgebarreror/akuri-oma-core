"""Akuri-OMA MCP server — exposes the REAL Akuri-OMA deterministic machinery as MCP tools.

Transport: stdio (JSON-RPC over stdin/stdout), so ANY MCP-capable host can mount it by command
+args: Hermes, kilocode, opencode, mimo-code, Claude Code, cursor, etc. It is not tied to any one
agent harness.

Single source of truth (the Akuri-OMA trilogy):
  A1 = methodology root   -> .../oma/system                (governs: directives, how-tos, pseudocode)
  A2 = registry            -> .../oma/specifications       (declares WHERE projects live
                             + points to the generated pack catalogue)
  A3 = code roots         -> a registered project's repo    (is-the-truth)
  PACKS = pack registry   -> .../oma/packs (data plugins: technologies, documentation,
                             methodologies; the engine composes them local-first)
Roots are declared at startup (env or CLI), never invented by the model. The rules:
  cadena A1 gobierna -> A2 declara -> A3 construye/verifica; desync -> fix A2, never bend A3.

Rule 9 mapping: the MODEL proposes (chooses checker/artifact/operation or a context); these MCP
tools GUARANTEE by running the real deterministic scripts (check.py / build.py / rule gates /
resolve-context) and returning the authoritative PASS/FAIL. Nothing is reimplemented.
"""

from __future__ import annotations

import json
import os
import re
import shlex
import subprocess
import sys
from dataclasses import dataclass
from pathlib import Path
from typing import Annotated, Literal

from mcp.server.mcpserver import MCPServer
from pydantic import Field

try:
    from dotenv import load_dotenv

    load_dotenv(Path(__file__).resolve().parent / ".env", override=False)
except Exception:
    pass

server = MCPServer("akuri-oma")

Kind = Literal["check", "build"]

# --------------------------------------------------------------------------- roots
# One workshop root, declared once; every component path derives from it.
AKURI_ROOT = os.environ.get("AKURI_ROOT", str(Path(__file__).resolve().parents[2]))
A1_DEFAULT = f"{AKURI_ROOT}/oma/system"
A2_DEFAULT = f"{AKURI_ROOT}/oma/specifications"
# The pseudocode engine owns the language (grammar + vocabulary + checker); A1 consumes it.
PSEUDOCODE_DEFAULT = f"{AKURI_ROOT}/oma/languages/pseudocode"
# The bundled pack registry (data plugins): technologies, documentation, methodologies...
PACKS_DEFAULT = f"{AKURI_ROOT}/oma/packs"
METHODOLOGIES_DEFAULT = f"{PACKS_DEFAULT}/methodologies"
# The engine's deterministic tools live here (moved out of A2 so A2 stays a pure registry).
ENGINE_TOOLS = Path(__file__).resolve().parent / "tools"

# A3 roots are DATA: the A2 registry (projects.yaml) declares where each project
# lives, and the machine-local layer (local/local.yaml) resolves it here. Adding a
# project is one registry entry; the engine needs no new code (A1 SECTION 07 MUST).
def _a2_tools_dir() -> Path:
    """The A2 tools directory that owns machine-local project resolution."""
    return Path(os.environ.get("AKURI_OMA_A2_ROOT", A2_DEFAULT)) / "tools"


def _paths_module():
    """A2's stdlib resolver (projects_root + per-project overrides), or None."""
    tools = _a2_tools_dir()
    if not tools.is_dir():
        return None
    if str(tools) not in sys.path:
        sys.path.insert(0, str(tools))
    try:
        import _paths  # type: ignore
    except ImportError:
        return None
    return _paths


def _env_slug(name: str) -> str:
    """Registry name -> canonical env suffix for a per-project A3 override."""
    return re.sub(r"[^A-Za-z0-9]+", "_", name).strip("_").upper()


def _env_overrides(name: str) -> list[str]:
    """Accepted env suffixes: the canonical slug and the compact historical
    spelling (a registry name with separators used to be flattened)."""
    canonical = _env_slug(name)
    compact = re.sub(r"[^A-Za-z0-9]", "", name).upper()
    return [canonical] if canonical == compact else [canonical, compact]


def _resolve_a3_roots() -> tuple[dict[str, Path], dict[str, str]]:
    """Registered projects resolved on this machine, plus the ones that are not.

    Resolution returning no project is not an error: a deployment may mount only
    some repos. The unresolved map keeps the omission visible in `oma_roots`
    instead of silently shrinking the registry.
    """
    resolver = _paths_module()
    if resolver is None:
        return {}, {}
    registry = resolver.load_registry()
    if not isinstance(registry, dict):
        return {}, {}
    roots: dict[str, Path] = {}
    unresolved: dict[str, str] = {}
    for raw_name, entry in registry.items():
        name = str(raw_name)
        env_name = next(
            (
                f"AKURI_OMA_A3_{suffix}"
                for suffix in _env_overrides(name)
                if os.environ.get(f"AKURI_OMA_A3_{suffix}")
            ),
            None,
        )
        override = os.environ.get(env_name) if env_name else None
        repo = Path(override).expanduser() if override else resolver.resolve_repo(name, entry)
        if isinstance(repo, Path) and repo.is_dir():
            roots[name] = repo
        elif repo is None:
            unresolved[name] = "not resolvable (no repo-location or projects_root)"
        else:
            unresolved[name] = f"not a directory on this machine: {repo}"
    return roots, unresolved


@dataclass(frozen=True)
class Roots:
    a1: Path
    a2: Path
    pseudocode: Path
    methodologies: Path
    packs: Path
    projects: dict[str, Path]
    unresolved: dict[str, str]

    def base(self, root: str) -> Path:
        """The declared base directory for a root name. Fails loud on an unknown root."""
        fixed = {
            "a1": self.a1,
            "a2": self.a2,
            "pseudocode": self.pseudocode,
            "methodologies": self.methodologies,
            "packs": self.packs,
        }
        if root in fixed:
            return fixed[root]
        if root.startswith("a3-"):
            project = root[len("a3-"):]
            if project in self.projects:
                return self.projects[project]
            # Tolerate historical spelling drift: match on a normalized registry key
            # instead of hardcoding any client alias.
            wanted = re.sub(r"[^A-Za-z0-9]", "", project).lower()
            matches = [
                path
                for name, path in self.projects.items()
                if re.sub(r"[^A-Za-z0-9]", "", name).lower() == wanted
            ]
            if len(matches) == 1:
                return matches[0]
            if project in self.unresolved:
                raise ValueError(
                    f"A3 root '{root}' is registered but not resolved on this machine: "
                    f"{self.unresolved[project]}"
                )
            known = ", ".join(sorted(self.projects)) or "none (registry unavailable)"
            raise ValueError(
                f"unknown A3 root '{root}': project '{project}' is not in the A2 registry "
                f"or does not resolve on this machine (registered: {known})"
            )
        raise ValueError(
            f"unknown root '{root}' (expected one of: {', '.join(self.names())})"
        )

    def names(self) -> list[str]:
        """Every root name this deployment resolves, registry included."""
        return [
            "a1",
            "a2",
            *(f"a3-{name}" for name in sorted(self.projects)),
            "pseudocode",
            "methodologies",
            "packs",
        ]

    def resolve(self, root: str, rel: str) -> Path:
        """Resolve a path against a named root; absolute paths pass through. Fails loud."""
        p = Path(rel)
        if p.is_absolute():
            base = p
        else:
            base = self.base(root) / rel
        if not base.exists():
            raise FileNotFoundError(f"resolved path does not exist: {base}")
        return base


def make_roots() -> Roots:
    projects, unresolved = _resolve_a3_roots()
    return Roots(
        a1=Path(os.environ.get("AKURI_OMA_A1_ROOT", A1_DEFAULT)),
        a2=Path(os.environ.get("AKURI_OMA_A2_ROOT", A2_DEFAULT)),
        pseudocode=Path(
            os.environ.get(
                "AKURI_PSEUDOCODE_ROOT",
                os.environ.get("AKURI_OMA_ENGINE", PSEUDOCODE_DEFAULT),
            )
        ),
        methodologies=Path(os.environ.get("AKURI_OMA_METHODOLOGIES_ROOT", METHODOLOGIES_DEFAULT)),
        packs=Path(os.environ.get("AKURI_PACKS_ROOT", PACKS_DEFAULT)),
        projects=projects,
        unresolved=unresolved,
    )


_ROOTS = make_roots()

# The tool schema enumerates exactly the roots this deployment resolves: the
# fixed components plus one `a3-<project>` per registered project. It is still a
# `str` at runtime, and the list is generated at import, so adding a project
# widens the schema without touching the engine.
RootName = Literal[tuple(_ROOTS.names())]


# --------------------------------------------------------------------------- runner
def _split_cli(cli: str) -> list[str]:
    """Split a declared CLI string into argv items. Explicit, never inferred."""
    return shlex.split(cli) if cli and cli.strip() else []


def _substitute(argv: list[str], root_path: Path, artifact: Path | None) -> list[str]:
    """Replace the declared placeholders so the caller never has to know machine paths.

    `{root}`  -> the resolved root base (for flags like --vocab that live beside the checker)
    `{artifact}` -> the resolved artifact, also marking that it must NOT be appended positionally
    """
    def one(item: str) -> str:
        item = item.replace("{root}", str(root_path))
        if artifact is not None:
            item = item.replace("{artifact}", str(artifact))
        return item

    return [one(item) for item in argv]


def _interpreter(script: Path) -> list[str]:
    """Infer the interpreter from the script's own extension, so a gate may declare a
    Python tool (check.py/build.py) or a Node tool (e.g. the akuri-pseudocode engine)."""
    suffix = script.suffix.lower()
    if suffix in (".mjs", ".cjs", ".js"):
        return [os.environ.get("AKURI_OMA_NODE", "node")]
    if suffix == ".ts":
        return [os.environ.get("AKURI_OMA_TS_NODE", "npx"), "ts-node"]
    return [sys.executable]


def _run(script: Path, *args: str) -> dict:
    """Run a deterministic script (check.py/build.py or the engine's node CLI)."""
    if not script.exists():
        raise FileNotFoundError(f"deterministic script not found: {script}")
    try:
        proc = subprocess.run(
            [*_interpreter(script), str(script), *args],
            capture_output=True,
            text=True,
            timeout=120,
        )
        stdout = (proc.stdout or "").strip()
        stderr = (proc.stderr or "").strip()
        output = stdout or stderr
        passed = proc.returncode == 0 and ("PASS" in stdout.upper() or stdout == "")
        return {
            "kind": "pass" if passed else "fail",
            "pass": passed,
            "exit_code": proc.returncode,
            "output": output,
            "script": str(script),
            "args": list(args),
        }
    except subprocess.TimeoutExpired:
        return {
            "kind": "timeout",
            "pass": False,
            "exit_code": -1,
            "output": f"timed out after 120s: {script}",
            "script": str(script),
            "args": list(args),
        }


# --------------------------------------------------------------------------- tools
def _component_kind(root: Path) -> dict | None:
    """Read a component's manifest (manifest.yaml / pack.yaml) if present.

    Light top-level key parser (no yaml dependency): the engine already reads pack.yaml
    with a line parser; manifests keep the identity keys at the top level.
    """
    for mf in ("manifest.yaml", "pack.yaml"):
        p = root / mf
        if not p.exists():
            continue
        d: dict[str, str] = {}
        for line in p.read_text(encoding="utf-8").splitlines():
            m = re.match(r"^(kind|name|pack|version):\s*(.+)$", line)
            if m:
                d[m.group(1)] = m.group(2).strip().strip("'\"")
        return {"file": mf, "kind": d.get("kind", "unknown"),
                "name": d.get("name") or d.get("pack"), "version": d.get("version")}
    return None


def _oma_roots() -> dict:
    """Return the declared Akuri-OMA roots (the single source of truth)."""
    components = {}
    for name, root in (("a1", _ROOTS.a1), ("a2", _ROOTS.a2),
                       ("pseudocode", _ROOTS.pseudocode), ("methodologies", _ROOTS.methodologies),
                       ("packs", _ROOTS.packs)):
        c = _component_kind(root)
        if c:
            components[name] = c
    projects = {name: str(path) for name, path in sorted(_ROOTS.projects.items())}
    return {
        "a1": str(_ROOTS.a1),
        "a2": str(_ROOTS.a2),
        "a3": projects,
        "a3_unresolved": dict(_ROOTS.unresolved),
        **{f"a3-{name}": path for name, path in projects.items()},
        "pseudocode": str(_ROOTS.pseudocode),
        "methodologies": str(_ROOTS.methodologies),
        "packs": str(_ROOTS.packs),
        "components": components,
        "note": "A1 governs -> A2 declares -> A3 builds/verifies. Fix A2, never bend A3. "
        "A3 roots are the A2 registry (projects.yaml) resolved on this machine; no client is "
        "compiled into the engine. pseudocode owns the language; methodologies is the general "
        "pack (oma/packs/methodologies); packs is the frozen library, each component "
        "self-described by a manifest (component model, A1 metamodel SECTION 07).",
    }


def _scan_bases(root: str) -> list[Path]:
    """The directories to scan for a root. For `a2`, also scan the methodologies pack (the
    general orchestrators/gates live in the pack, not in A2 anymore — A2 is the registry)."""
    base = _ROOTS.resolve(root, ".")
    if root == "a2":
        return [base, _ROOTS.methodologies]
    return [base]


def _oma_discover(
    root: Annotated[
        RootName,
        Field(
            description="Which declared root to scan. Values: a1 (methodology), a2 "
            "(project registry + the methodologies pack), a3-<project> "
            "(a registered real codebase), pseudocode (the language engine), methodologies "
            "(the pack), packs (the frozen library). "
            "Use oma_roots to see the paths and the registered projects."
            "Use oma_roots to see the paths."
        ),
    ],
    kind: Annotated[
        Kind,
        Field(description="""
            'check' to list deterministic check*.py gates (structure/connection/form checkers);
            'build' to list build*.py idempotent builders.
        """),
    ] = "check",
) -> list[dict]:
    """List every deterministic script of a kind under a root — the exact paths oma_check/oma_build can run."""
    bases = _scan_bases(root)
    pattern = "check*.py" if kind == "check" else "build*.py"
    scripts = []
    for base in bases:
        for p in sorted(base.rglob(pattern)):
            if ".git" in p.parts:
                continue
            rel = p.relative_to(base)
            scripts.append({"path": str(p), "relative": str(rel), "root": root, "deterministic": True})
    return scripts


def _oma_orchestrators(
    root: Annotated[
        RootName,
        Field(
            description="Root to scan for orchestrators. Values: a2 (per-project specs) or an "
            "a3 code root. Use oma_roots to see the paths."
        ),
    ],
) -> list[dict]:
    """List the declared Socratic orchestrators (folders named 'orchestrate-*') under a root."""
    bases = _scan_bases(root)
    found = []
    for base in bases:
        for d in sorted(base.rglob("orchestrate-*")):
            if not d.is_dir() or ".git" in d.parts:
                continue
            check = d / "deterministic" / "check.py"
            found.append(
                {
                    "orchestrator": d.name,
                    "folder": str(d),
                    "deterministic_check": str(check) if check.exists() else None,
                }
            )
    return found


def _oma_check(
    root: Annotated[
        RootName,
        Field(
            description="Root to resolve checker/artifact against. Values: a1 (methodology), a2 "
            "(specs), a3-<project> (a registered codebase), pseudocode (the language engine). "
            "Use oma_roots to see the paths and the registered projects."
        ),
    ],
    checker: Annotated[
        str,
        Field(
            description="Path to the deterministic checker script (a check.py). Absolute, or "
            "relative to root. Use oma_discover to list valid checkers."
        ),
    ],
    artifact: Annotated[
        str,
        Field(
            description="Path to the artifact being audited (rule doc, module page, source file). "
            "Absolute, or relative to root."
        ),
    ],
    cli: Annotated[
        str,
        Field(
            description="The checker's OWN entry arguments, stated explicitly, as one string. "
            "Two placeholders are substituted for you: {artifact} = the resolved artifact, and "
            "{root} = the resolved root base. Examples: '--path {artifact}' for the A1 how-to "
            "gates; for the pseudocode gate use root 'pseudocode' with checker 'bin/oma.mjs' and "
            "cli 'check-syntax --path {artifact} --vocab {root}/02-language/vocab.base.yaml'. "
            "Leave empty only when the checker reads the artifact positionally (sys.argv[1])."
        ),
    ] = "",
) -> dict:
    """Run an Akuri-OMA deterministic checker (check.py) against an artifact. The model proposes
    checker+artifact; this tool guarantees by running the real script. The invocation is declared,
    never guessed: `cli` carries the checker's own flags and `{artifact}` marks where the resolved
    artifact goes (appended positionally when `cli` is empty). Returns {kind, pass, exit_code,
    output} plus the exact argv used."""
    ch = _ROOTS.resolve(root, checker)
    art = _ROOTS.resolve(root, artifact)
    base = _ROOTS.base(root)
    flags = _split_cli(cli)
    if any("{artifact}" in flag for flag in flags):
        argv = _substitute(flags, base, art)
    else:
        argv = [*_substitute(flags, base, None), str(art)]
    return {"message": _run(ch, *argv), "checker": str(ch), "artifact": str(art), "cli": argv}


def _oma_build(
    root: Annotated[
        RootName,
        Field(
            description="Root to resolve builder against. Values: a2 (spec how-tos) or an a3 code "
            "root. Use oma_roots to see the paths."
        ),
    ],
    builder: Annotated[
        str,
        Field(
            description="Path to the deterministic builder script (a build.py). Absolute, or "
            "relative to root. Use oma_discover (kind='build') to list builders."
        ),
    ],
    cli: Annotated[
        str,
        Field(
            description="The builder's OWN flags as one string, e.g. '--instance invesback "
            "--module-name x --supradomain core-services'. Split into argv server-side. Leave "
            "empty when the builder takes no arguments or reads them positionally."
        ),
    ] = "",
) -> dict:
    """Run an Akuri-OMA deterministic builder (build.py) — an idempotent constructor. The flags are
    passed through exactly as declared; nothing is inferred from the artifact."""
    b = _ROOTS.resolve(root, builder)
    argv = _substitute(_split_cli(cli), _ROOTS.base(root), None)
    return {"message": _run(b, *argv), "builder": str(b), "cli": argv}


# --------------------------------------------------------------------------- registers
def _oma_context(
    technology: Annotated[
        str,
        Field(description="Technology of the context, e.g. 'angular', 'nestjs', or 'any'. Empty when using 'instance'."),
    ] = "",
    applies_to: Annotated[
        str,
        Field(description="Artifact kind the context targets, e.g. 'page', 'module', 'repo'. Empty when using 'instance'."),
    ] = "",
    target: Annotated[
        str,
        Field(description="Absolute path the gates run against (the artifact/repo under audit)."),
    ] = "",
    project: Annotated[
        str,
        Field(description="Optional project (registry entry) whose local rules join the composition. Empty = none."),
    ] = "",
    instance: Annotated[
        str,
        Field(description="Optional instance id '<project>/<layer>/<stem>' (from oma_instances): composes the rules the instance declares, instead of technology+applies-to."),
    ] = "",
    action: Annotated[
        str,
        Field(description="'audit' (default), 'create' or 'fix'. Same context, same gates, three flavors."),
    ] = "audit",
) -> dict:
    """Resolve the context and RUN it: compose the applicable RULES (by technology+applies-to+
    project, or from a declared instance) and apply its rule gates through the engine. One call =
    the precise context + its deterministic PASS/FAIL."""
    runner = ENGINE_TOOLS / "run-context.py"
    if not runner.exists():
        raise FileNotFoundError(f"context runner not found: {runner} (engine tools missing)")
    if not target and instance:
        parts = instance.split("/")
        if len(parts) != 3:
            raise ValueError("instance id must be <project>/<layer>/<stem>")
        project, layer, stem = parts
        rows = _oma_instances(project=project, layer=layer)
        row = next((r for r in rows if (r.get("file") or "").endswith(f"{stem}.md")), None)
        if not row or not row.get("path"):
            raise ValueError(f"instance not found (or no A3 path): {instance}")
        root_name = f"a3-{project}"
        target = str(_ROOTS.base(root_name) / row["path"].rstrip("/"))
    if not target:
        raise ValueError("target is required (or provide an 'instance' whose A3 path is resolvable)")
    argv = [sys.executable, str(runner), "--target", target, "--action", action]
    if instance:
        argv += ["--instance", instance]
    else:
        if not (technology and applies_to):
            raise ValueError("provide 'instance', or 'technology' + 'applies_to'")
        argv += ["--technology", technology, "--applies-to", applies_to]
        if project:
            argv += ["--project", project]
    proc = subprocess.run(argv, capture_output=True, text=True, timeout=180)
    return {
        "pass": proc.returncode == 0,
        "exit_code": proc.returncode,
        "technology": technology or None,
        "applies_to": applies_to or None,
        "project": project or None,
        "instance": instance or None,
        "output": (proc.stdout + proc.stderr).strip(),
        "argv": argv,
    }


server.add_tool(
    _oma_roots,
    name="oma_roots",
    description=(
        "Return the declared Akuri-OMA roots: A1 methodology, A2 per-project specs, A3 real "
        "codebases. The single source of truth for every other oma_* tool. Chain: A1 governs -> "
        "A2 declares -> A3 builds/verifies; on mismatch fix A2, never bend A3."
    ),
)
server.add_tool(
    _oma_discover,
    name="oma_discover",
    description=(
        "List every deterministic script under a root: kind='check' -> check*.py gates, "
        "kind='build' -> build*.py builders. Returns the exact absolute paths that oma_check / "
        "oma_build can run."
    ),
)
server.add_tool(
    _oma_orchestrators,
    name="oma_orchestrators",
    description=(
        "List the declared Socratic Akuri-OMA orchestrators (folders named 'orchestrate-*') "
        "under a project spec root, each with its deterministic check.py (null when missing)."
    ),
)
server.add_tool(
    _oma_check,
    name="oma_check",
    description=(
        "Run an Akuri-OMA deterministic checker (check.py) against an artifact. The model "
        "proposes checker + artifact + the checker's own entry arguments (cli); this tool "
        "guarantees by running the real script. Returns the authoritative {kind, pass, "
        "exit_code, output} plus the exact argv used."
    ),
)
server.add_tool(
    _oma_build,
    name="oma_build",
    description=(
        "Run an Akuri-OMA deterministic builder (build.py), an idempotent constructor. State the "
        "builder's own flags in cli (--instance, --module-name, --supradomain, ...). Returns the "
        "builder's exit, pass, output and the exact argv used."
    ),
)


server.add_tool(
    _oma_context,
    name="oma_context",
    description=(
        "Resolve a task context (technology + applies-to + optional project) and RUN it: compose "
        "the applicable RULESET (methodologies + technologies + project) and apply its rule gates "
        "through the engine. The headline tool: one call = the precise context + its deterministic "
        "PASS/FAIL, without repeating configuration and without mixing technologies."
    ),
)


def _oma_instances(
    project: Annotated[
        str,
        Field(description="Project (registry entry), e.g. an entry from oma_roots. Empty = all projects."),
    ] = "",
    technology: Annotated[
        str,
        Field(description="Filter by technology, e.g. 'nestjs', 'angular'. Empty = all."),
    ] = "",
    layer: Annotated[
        str,
        Field(description="Filter by layer: backend | frontend | persistence | documentation. Empty = all."),
    ] = "",
) -> list[dict]:
    """List the declared A3 INSTANCES (each project's `.akuri/02-instance-pool`): which instance
    exists (layer + technology), where it lives in A3 (repo-location, entry-point), its status and
    the RULESETs that govern it. A3 is thus addressed per instance, not as one opaque root."""
    lister = ENGINE_TOOLS / "list-instances.py"
    if not lister.exists():
        raise FileNotFoundError(f"instance lister not found: {lister} (engine tools missing)")
    argv = [sys.executable, str(lister), "--json"]
    if project:
        argv += ["--project", project]
    if technology:
        argv += ["--technology", technology]
    if layer:
        argv += ["--layer", layer]
    proc = subprocess.run(argv, capture_output=True, text=True, timeout=60)
    if proc.returncode != 0:
        raise RuntimeError(proc.stderr.strip() or "list-instances failed")
    return json.loads(proc.stdout)


def _oma_stack(
    project: Annotated[
        str,
        Field(description="Project (registry entry, from oma_roots)."),
    ],
) -> dict:
    """Validate a project's pack declaration: `.akuri/01-tech-stack/stack.yaml` must list
    packs that exist in the frozen catalogue with the same version, and every technology
    an instance uses that resolves to a pack must be declared. Returns the gate verdict."""
    checker = ENGINE_TOOLS / "check-stack.py"
    if not checker.exists():
        raise FileNotFoundError(f"stack checker not found: {checker} (engine tools missing)")
    argv = [sys.executable, str(checker), "--project", project, "--json"]
    proc = subprocess.run(argv, capture_output=True, text=True, timeout=120)
    return {
        "project": project,
        "pass": proc.returncode == 0,
        "exit_code": proc.returncode,
        "output": (proc.stdout + proc.stderr).strip(),
        "args": argv,
    }


server.add_tool(
    _oma_stack,
    name="oma_stack",
    description=(
        "Validate a project's pack declaration against the frozen library. "
        "`.akuri/01-tech-stack/stack.yaml` declares `packs: [{id, version}]`; the gate "
        "fails when a declared pack is missing or version-drifted (S02), when an instance "
        "uses an undeclared pack (S03), or when the stack is missing (S01). Use it before "
        "oma_context to prove declared = used."
    ),
)

server.add_tool(
    _oma_instances,
    name="oma_instances",
    description=(
        "List the declared A3 instances (which instance exists per layer/technology, its A3 "
        "location and the RULESETs that govern it). LOCAL-FIRST: reads the project's colocated "
        "`<repo>/.akuri/02-instance-pool` when the A2 pointer declares it, else A2's "
        "`.akuri/02-instance-pool`. Use it to learn what exists in A3 and what rules apply."
    ),
)


def _oma_select(
    instance: Annotated[
        str,
        Field(description="Instance id '<project>/<layer>/<stem>' (from oma_instances)."),
    ],
    target_kind: Annotated[
        str,
        Field(description="Artifact kind of the action, e.g. 'page', 'layout', 'module'."),
    ] = "page",
    technology: Annotated[
        str,
        Field(description="Override the technology (default: the instance's technology). Empty = instance's."),
    ] = "",
) -> dict:
    """Select, from ALL the corpus, the RULES and DOCUMENTS that affect an action: the RULESET
    (rules that must hold), the CONSTRUCTOR (the how-to that builds it), the PATTERNS and the
    module's TOOLS. Everything that affects this action, nothing that does not."""
    sel = ENGINE_TOOLS / "select-context.py"
    if not sel.exists():
        raise FileNotFoundError(f"selector not found: {sel} (engine tools missing)")
    argv = [sys.executable, str(sel), "--instance", instance, "--target-kind", target_kind, "--json"]
    if technology:
        argv += ["--technology", technology]
    proc = subprocess.run(argv, capture_output=True, text=True, timeout=60)
    if proc.returncode != 0:
        raise RuntimeError(proc.stderr.strip() or "select-context failed")
    return json.loads(proc.stdout)


server.add_tool(
    _oma_select,
    name="oma_select",
    description=(
        "Select the rules and documents that affect an action (from all the corpus), given an "
        "instance + artifact kind: the RULESET (what must hold), the CONSTRUCTOR (the how-to that "
        "builds it), the PATTERNS and the module TOOLS. The mechanism to scope a context before "
        "touching A3."
    ),
)


def _oma_construct(
    instance: Annotated[
        str,
        Field(description="Instance id '<project>/<layer>/<stem>' (from oma_instances)."),
    ],
    brief: Annotated[
        str,
        Field(description="Path to the completed intake brief (YAML) with the answers and the construction params the constructor declares in its entry.required block (hyphens as underscores, e.g. module_dir, entity)."),
    ],
    target_kind: Annotated[
        str,
        Field(description="Artifact kind to build, e.g. 'page', 'layout'."),
    ] = "page",
    action: Annotated[
        str,
        Field(description="'create' (default), 'audit' or 'fix'."),
    ] = "create",
) -> dict:
    """Resolve the CONSTRUCTOR for the artifact and INVOKE it to build it (SELECT -> PLAN ->
    BUILD). If the brief is incomplete, returns the Socratic questions still unanswered. Returns
    the constructor's exit and output; the engine/gates then guarantee the form."""
    runner = ENGINE_TOOLS / "build-context.py"
    if not runner.exists():
        raise FileNotFoundError(f"builder not found: {runner} (engine tools missing)")
    argv = [sys.executable, str(runner), "--instance", instance, "--target-kind", target_kind,
            "--brief", brief, "--action", action]
    proc = subprocess.run(argv, capture_output=True, text=True, timeout=180)
    return {
        "pass": proc.returncode == 0,
        "exit_code": proc.returncode,
        "instance": instance,
        "target_kind": target_kind,
        "action": action,
        "output": (proc.stdout + proc.stderr).strip(),
        "argv": argv,
    }


server.add_tool(
    _oma_construct,
    name="oma_construct",
    description=(
        "Build an artifact: resolve the CONSTRUCTOR (the how-to that builds it) for an instance "
        "+ artifact kind and INVOKE it, given a completed intake brief. The final link: select -> "
        "plan -> build. Returns the Socratic questions when the brief is incomplete."
    ),
)


def _oma_plan(
    instance: Annotated[
        str,
        Field(description="Instance id '<project>/<layer>/<stem>' (from oma_instances)."),
    ],
    brief: Annotated[
        str,
        Field(description="Path to the intake brief (YAML). If incomplete, returns the Socratic questions."),
    ],
    target_kind: Annotated[
        str,
        Field(description="Artifact kind, e.g. 'page', 'layout'."),
    ] = "page",
    action: Annotated[
        str,
        Field(description="'create' (default) | 'audit' | 'fix'."),
    ] = "create",
) -> dict:
    """Resolve the PANORAMA that heads the construction: the scoped BRIEF plus the GOVERNING SET
    (norms, rules, procedure/how-to, patterns, design system, containers, reusable, tests, tools).
    Returns the panorama text; the Socratic questions when the brief is incomplete."""
    runner = ENGINE_TOOLS / "plan-context.py"
    if not runner.exists():
        raise FileNotFoundError(f"planner not found: {runner} (engine tools missing)")
    out = "/tmp/oma-plan-context"
    argv = [sys.executable, str(runner), "--instance", instance, "--target-kind", target_kind,
            "--brief", brief, "--out", out, "--action", action]
    proc = subprocess.run(argv, capture_output=True, text=True, timeout=120)
    md = Path(f"{out}.md")
    return {
        "pass": proc.returncode == 0,
        "exit_code": proc.returncode,
        "instance": instance,
        "panorama": md.read_text(encoding="utf-8") if md.exists() else "",
        "output": (proc.stdout + proc.stderr).strip(),
        "argv": argv,
    }


server.add_tool(
    _oma_plan,
    name="oma_plan",
    description=(
        "Resolve the PANORAMA that heads a construction: the scoped BRIEF + the GOVERNING SET "
        "(norms + rules + procedure/how-to + patterns + design system + containers + reusable + "
        "tests + tools). Ask the Socratic questions when the brief is incomplete."
    ),
)


# --------------------------------------------------------------------------- documentation pack (doc_*)
# ONE access point (Option A): the oma/packs/methodologies/documentation gates are exposed here so the per-pack
# MCP servers can be retired from the client config. The packs stay as DATA discovered by the
# engine (search_dirs / pack.yaml / .akuri local-first). Imported, never duplicated: the real
# gates in tools/ remain the source of truth.
import importlib.util  # noqa: E402

_DOC_PACK = Path(f"{PACKS_DEFAULT}/methodologies/documentation")
_DOC_SPEC = importlib.util.spec_from_file_location(
    "akuri_oma_documentation_server", str(_DOC_PACK / "mcp" / "server.py")
)
_DOC_MOD = importlib.util.module_from_spec(_DOC_SPEC)
assert _DOC_SPEC.loader is not None
_DOC_SPEC.loader.exec_module(_DOC_MOD)

server.add_tool(_DOC_MOD.doc_version, name="doc_version",
                description="The oma/packs/methodologies/documentation pack manifest and version.")
server.add_tool(_DOC_MOD.doc_roots, name="doc_roots",
                description="Declared roots: pack, tools, corpus, and the ADL/pseudocode engines.")
server.add_tool(_DOC_MOD.doc_discover, name="doc_discover",
                description="Discover epics, transversals and the project's local rules under a corpus.")
server.add_tool(_DOC_MOD.doc_check, name="doc_check",
                description="Run the deterministic gate (epic or transversal) over a functional document -> PASS/FAIL.")
server.add_tool(_DOC_MOD.doc_plan, name="doc_plan",
                description="Build the construction panorama (per layer) from a transversal document.")
server.add_tool(_DOC_MOD.doc_build, name="doc_build",
                description="Scaffold an epic (index + transversals) or a transversal from the templates.")
server.add_tool(_DOC_MOD.doc_audit, name="doc_audit",
                description="Audit a transversal's routes/models references against an A3 repo.")


def main() -> None:
    server.run(transport="stdio")


if __name__ == "__main__":
    main()