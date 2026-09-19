# Rule — One Module at a Time

> Level: L1 · Category: transversal · Scope: every module operation (audit, create, fix) of any instance.

Module operations are sequential: one module's operation runs to completion and
reports (PASS/FAIL) before another module's operation starts. Interleaving modules
is forbidden.

- A second module's operation MUST NOT start while a first module's operation is
  in flight. — MUST NOT
- A module MUST NOT be reported done until its own operation has fully completed. — MUST NOT
- Several modules in a plan MUST be executed serially, in declared order, each
  waiting for the previous one's completion. — MUST
- Steps within ONE module MAY run in the order the module's own pipeline declares. — MAY