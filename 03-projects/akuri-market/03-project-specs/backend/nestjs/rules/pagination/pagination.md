# Rule — pagination (golden rule: uniform list responses)

> File: 03-project-specs/backend/nestjs/rules/pagination/pagination.md
> Level: L4 (per-technology) + transversal L3 · Gate: structure-checker + test · Kind: rule (invariant)

EVERY endpoint that returns a LIST of records (any module) MUST paginate and return a UNIFORM
envelope. There is exactly ONE standard shape, shared across every module. — MUST

The paginated list response envelope is: — MUST
- **items** — the records of the current page (array)
- **total** — the total number of matching records BEFORE pagination
- **page** — the current page number (1-indexed)
- **limit** — the number of items per page
- **totalPages** — the total number of pages = `Math.ceil(total / limit)`

The standard pagination query params (every list endpoint accepts these) are: — MUST
- **page** — page number, 1-indexed, default `1`
- **limit** — items per page, default `10`, clamped to max 100
- **search** — optional free-text search
- **sortBy** / **sortOrder** (`asc`|`desc`) — optional sorting

Implementation contract (mirrors `akuri-market-backend/src/shared/dtos/paginated-response.ts`): — MUST
- Domain layer returns `PaginatedResult<T> = { items: T[]; total: number }`.
- The use case receives `PaginationParams` (sanitized by `normalizePagination`, which enforces
  `page >= 1` and `1 <= limit <= maxLimit`).
- The controller returns `PaginatedResponseDto<T>` with `items, total, page, limit, totalPages`,
  built from the domain result via `PaginatedResponseDto.from(result, { page, limit })`.
- Pagination, sorting and search live in ONE canonical shared file; no module reimplements the
  envelope. — MUST

## Deterministic gate
- structure-checker: the shared paginated DTO (single canonical source) declares the full
  envelope (`items`, `total`, `page`, `limit`, `totalPages`) + the `normalizePagination`
  defaults (page 1, limit 10, maxLimit 100).
- test (behavior gate): a module's list endpoint returns the uniform envelope and honor
  `page`/`limit` slicing and clamping.