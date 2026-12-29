# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Gondi.js is a TypeScript SDK for NFT-backed lending on Ethereum. It provides functionality to borrow, lend, refinance, and liquidate NFT loans. Published as the `gondi` npm package.

## Commands

- **Install**: `bun install`
- **Build**: `bun run build` (esbuild bundle + tsc declarations + tsc-alias)
- **Lint**: `bun run lint` (prettier check + eslint)
- **Test**: `bun run test` (`bun test tests/`)
- **Verify**: `bun run verify` (lint, which includes the format check, then tests; what CI runs)
- **Lint fix**: `bun run lint-fix`
- **Format**: `bun run fmt`
- **GraphQL codegen**: `bun run gql:types` (requires `GONDI_API` env var or defaults to `https://api.gondi.xyz/lending/graphql`; uses `.env` file)
- **Docs**: `bun run docs`

Pre-commit hook runs `bun lint && bun fmt-check`.

## Architecture

### Entry Point & Core Class

`src/index.ts` exports the `Gondi` class (from `src/gondi.ts`) as the main SDK entry point. `Gondi` orchestrates two client layers:

- **`contracts`** (`src/clients/contracts/`) — Smart contract wrappers using viem
- **`apiClient`** (`src/clients/api/`) — GraphQL API client using Apollo (no-cache policy everywhere)

### Contract Versioning

The protocol has multiple contract versions. The mapping between internal version strings and class implementations is critical:

| Version String | Class   | ABI | Notes                                       |
| -------------- | ------- | --- | ------------------------------------------- |
| `'1'`          | `MslV4` | v4  | Legacy, no PurchaseBundler support          |
| `'2'`          | `MslV5` | v5  | Added auction liquidations                  |
| `'3'`          | `MslV6` | v6  | Uses `tranche` instead of `source`          |
| `'3.1'`        | `MslV6` | v7  | Same class as V3, version-conditional logic |
| `'3.2'`        | `MslV6` | v8  | Same class as V3, version-conditional logic |

**V3.1 and V3.2 share the MslV6 class** but pass their version to the constructor. The class has conditionals on `this.version` for fields and features that differ between them (e.g., the extra `loanId` field in `signExecutionData`). Only V3 has `cancelAllOffers`, and no V3 version has `cancelAllRenegotiations`: those methods throw a "not supported" error rather than calling a function the ABI lacks.

Version is determined at runtime from deployed contract addresses via `getVersionFromMslAddress()` in `src/deploys.ts`.

Key contract types: MultiSourceLoan (MSL), AuctionLoanLiquidator, UserVault, PurchaseBundler.

### Contract Interaction Pattern

All contract wrappers extend `BaseContract`. Two critical patterns:

1. **`safeContractWrite`** — A Proxy that simulates every transaction before broadcasting. All state-changing contract calls must go through this. It prevents broadcasting transactions that would revert.
2. **`contract.read`** — Standard viem read operations for view/pure functions.

### GraphQL Layer

- Queries/mutations live in `src/clients/api/graphql/**/*.gql`
- Generated types output to `src/generated/graphql/index.ts` — **never edit manually**
- Schema saved to `src/generated/graphql/lending-schema.graphql`
- After modifying `.gql` files, run `bun run gql:types` to regenerate
- For fields the live API does not serve yet, `GONDI_API` (in `.env`) can name a schema file: the
  committed `lending-schema.graphql` with only the new definitions appended (`extend type Query`
  and the like). A whole unreleased server schema instead drags unrelated additions and removals
  into the generated files.
- Two-phase mutation pattern: `generate*Hash` (get hash to sign) → `save*` (persist signed data)
- The schema is parsed by `schemaScalarsLink.ts`, which only the SDK's own client needs.
  `scalarsLink.ts` loads it with that client's first request; a static import of it would make every
  app download the schema and parse it at start.

Scalar mappings: `BigInt`→`bigint`, `Address`/`Hash`/`Hex`→viem types, `DateTime`→`Date`, `Int64`→`number` (loses precision beyond 2^53-1).

### Generated Code (do not edit)

- `src/generated/graphql/` — GraphQL codegen output
- `src/generated/blockchain/` — Contract ABIs (v4–v8, seaport, seaDrop, cryptopunks, etc.). No
  command regenerates this directory. The ABI of a contract another team deployed (Seaport,
  SeaDrop) is the one verified for the deployed address, not the one on its repository's main
  branch, which may have moved since: `https://sourcify.dev/server/v2/contract/<chainId>/<address>?fields=abi`,
  written as `export const <name>Abi = [...] as const` with the address in a comment on the
  export (`seaDrop.ts`). Its calldata tests compare against vectors from another encoder, such
  as Foundry's `cast calldata` (`tests/clients/contracts/fixtures/`).

### Stream Entry Point (`gondi/stream`)

`src/stream/` is a second package entry, built by `esbuild.js` as `dist/stream.mjs` and `dist/stream.cjs` and mapped in `package.json` `exports` (plus `typesVersions` for `moduleResolution: node`). It must not import `@/gondi`, Apollo or viem at runtime: only `graphql-ws/client`, the `.gql` documents (loaded as text by esbuild and by `bunfig.toml` in tests) and type-only imports from `@/generated/graphql`. Scalars arrive as JSON strings there, so `src/stream/events.ts` parses them. The `exports` map must keep `./dist/*` for consumers' deep type imports (`tests/package.test.ts` checks it).

### Path Alias

`@/*` maps to `./src/*` (configured in tsconfig.json, resolved by tsc-alias at build time). Always use `@/` imports in source code.

## Critical Patterns & Gotchas

### Loan Types: `tranche` vs `source`

V4/V5 loans use a `source` array. V6+ loans use a `tranche` array. The `loanToMslLoan()` utility in `src/utils/loan.ts` normalizes both to `source` for contract calls. **Always use `loanToMslLoan()` before passing loans to contract methods.**

### `startTime` vs `contractStartTime`

Loans have two timestamps: `startTime` (logical creation from API) and `contractStartTime` (on-chain execution, may be later). The contract uses `contractStartTime` for interest calculations. `loanToMslLoan()` adjusts the duration to account for this delta. When constructing loans from API data for contract calls, set `contractStartTime: loan.startTime` if no separate value exists.

### BigInt & BPS Math

- All blockchain values (amounts, durations, timestamps) are `bigint`
- Basis points constant: `BPS = 10000n` (1 BPS = 0.01%)
- Use `mulDivUp`/`mulDivDown` from `src/utils/number.ts` for fixed-point math
- Blockchain timestamps are in **seconds**; JS `Date` uses **milliseconds** — use `src/utils/dates.ts` for conversion

### Address Comparison

Ethereum addresses are case-insensitive. Always use `areSameAddress()` from `src/utils/string.ts`, never `===`.

### Transaction Results

Contract write methods return an object with `waitTxInBlock()`. Always await this before using the result:

```typescript
const result = await gondi.emitLoan({...});
const { loan, loanId } = await result.waitTxInBlock();
```

Inside a `waitTxInBlock`, get the receipt with `waitForSucceededReceipt` (or return `minedTransaction`) from `src/utils/blockchain.ts`, never a bare `waitForTransactionReceipt`: viem resolves a reverted transaction's receipt like any other, so a bare wait reports a revert as a missing event.

### Event Parsing

After transactions, events are parsed with `parseEventLogs`. Always validate the event array length before accessing elements — do not assume events exist.

### Step Callback (UI Integration)

`Gondi.create()` accepts `onStepChange` to track transaction progress (signature waiting/success, tx broadcasted/confirmed, and an `error` status for any failed step). The callback wraps the wallet via `addStepCallback.ts`.

## Code Style

- Prettier: 100 char width, single quotes, trailing commas
- ESLint: `simple-import-sort` plugin enforces sorted imports
- Unused variables must be prefixed with `_`
- TypeScript strict mode; no unused locals/parameters
- ES modules only (`"type": "module"`)
- Use `Optional<T, K>` and `OptionalNullable<T, K>` from `src/utils/types.ts` to derive SDK input types from generated GraphQL types (see `src/model.ts`)

## Workflow

- **Shared rules**: when this package is checked out as a subdirectory of a
  wider repository, the `AGENTS.md` one level above it carries the development
  workflow, the Git and PR conventions, and the review flow; this guide then
  covers only what is specific to the SDK. Standalone, this guide is the whole
  of it.
- **Plan first**: Always enter plan mode before starting any task to align on approach before making changes.
- **Post-change steps**: See the `Maintenance Guidelines` section below for detailed requirements on version bumping, changelog updates, and documentation generation.

## Maintenance Guidelines

### Changelog Management

- **CRITICAL**: Update CHANGELOG.md with every version bump in package.json
- Document all breaking changes, new features, and bug fixes
- Follow the existing format with version headers (# Breaking Changes X.X.X)
- Breaking changes must include:
  - Clear **Description** section
  - **Reason** for the change (when applicable)
  - **Migration Steps** with code examples
- Use consistent categories: BREAKING, NEW, ENHANCEMENT, FIX
- Each version section should include:
  - Version number header
  - "Important" section
  - Table of Contents with linked entries
  - Detailed descriptions for each change

### Documentation Generation

- Documentation is a **generated build artifact** and is **not committed** to the
  repo (`docs/` is gitignored). The `Main` workflow regenerates it on each
  release and publishes it to the `gh-pages` branch:
  - `docs/lts/` → site root (served at https://gondixyz.github.io/gondi-js)
  - `docs/{version}/` → `gondixyz.github.io/gondi-js/{version}/` (the newest 10 versions;
    GitHub Pages caps the site at 1 GB)
- Run `bun run docs` locally only when you want to preview output; do not commit
  the result.
- Ensure JSDoc on all exported types, methods, and interfaces reflects API
  changes so the generated docs stay accurate.

### Code Review Considerations

When reviewing PRs (including @claude reviews), ensure:

1. **CHANGELOG.md is updated** for any public API changes
2. **Version bump** in package.json matches change severity:
   - MAJOR: Breaking changes
   - MINOR: New features (backwards compatible)
   - PATCH: Bug fixes (backwards compatible)
3. **JSDoc updated** for any public API changes (docs are generated on release; `docs/` is not committed)
4. **Breaking changes clearly documented** with migration guides
5. All exported types, methods, and interfaces are documented with JSDoc comments
6. GraphQL schema changes trigger `bun run gql:types` regeneration

### GitHub Actions Setup

- **Claude PR Review**: Requires `CLAUDE_CODE_OAUTH_TOKEN` repository secret
  - Install Claude GitHub App: https://github.com/apps/claude
  - Or run `/install-github-app` from Claude Code CLI
  - Workflow triggers on @claude mentions in PR comments
- Pre-commit hooks run `bun lint && bun fmt-check`
