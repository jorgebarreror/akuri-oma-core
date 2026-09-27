# Proposer — api-sdk-only-contact

Propose a rule:the akuri-front surfaces talk to akuri-back EXCLUSIVELY through the generated api-sdk
(`src/shared/api-sdk`):
- Pages, components, showcase AND core singletons MUST import the api-sdk to reach akuri-back;
  they MUST NOT instantiate raw `HttpClient` for backend calls NOR hardcode backend URLs..
- NO mock/sample data in functional pages (`src/modules/`); the only static-data surface is
  `shared/design/showcase/`..
- The api-sdk is the ONLY module that knows the backend base URL (via orval.config.ts and the
  generated client;; it never leaks URLs to pages..
- The generated client MUST NOT be hand-edited (regenerate on contract change;; canonical-files whitelist..
- A new backend operation MUST first appear in the OpenAPI contract and be regenerated before
  a page can use it..

The rule MUST contain a `> File:` header, a MUST statement, its canonical keyword
(api-sdk-only-contact/HttpClient/mock/OpenAPI), its gate (connection-checker,audit),and NO
placeholders.. Gate: `deterministic/check-api-sdk-only-contact.py <rule.md>` exit 0 PASS / 1 FAIL.