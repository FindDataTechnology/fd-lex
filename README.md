# fd-lex

> **Part of the [Lex line (寻数·识律)](https://www.finddatatech.cloud/products/lex)** — Law made understandable — for practitioners and the public alike.
>
> [English](README.md) · [简体中文](README.zh-CN.md)

<!-- deploy-location -->
> **Deploy manifests are not in this repo.** Cluster manifests have moved to `fd-infra-deploy/all-services/`,
> and Application definitions live in `fd-infra-deploy/argocd/`.
> Rationale and criteria: `openspec/changes/consolidate-deploy-manifests` (2026-11-20).

Lex is a standalone platform facade repo: the four-entrance web surface (landing / console / admin) plus a FastAPI server (billing / distribution / admin APIs).

**Two host faces (not two addresses for one entrance)** — full definition in `docs/PRODUCT-LINEUP.md` and the single source of truth `docs/product-lineup.json`:

| Host face | Domain | Responsibility |
|---|---|---|
| Product face `product` | `law.finddatatech.cloud` | LiangLü product facade; the public entry referenced by the website and materials; pages declare `rel=canonical` |
| Platform face `platform` | `lex.finddatatech.cloud` | Family and existing-customer entry; also hosts `/console`, `/mcp`, and the signer public chain — Logto redirects and in-flight signing chains are pinned here and **must not be re-pointed** |

The two faces do not redirect to each other (2026-10-30 ruling: each is independently reachable). **Known debt:** both faces currently serve the same front-end build; content divergence between the product site and the console is not done.

Repo genesis: `openspec/changes/lex-platform-v1` (task 4.1 **only landed the skeleton that year**; the server has since grown into a real billing surface — see the correction under "Repo layout"). Stack (design D12): front end React 19 + Vite + TS + Tailwind v4 + i18next bilingual (fd fleet recipe); server Python FastAPI (ported from the Wanxing bookkeeping concepts); deployed on cheap fd-prod + TCR + ArgoCD (the existing mcp-service-deploy pattern).

The service itself (statute / case / corpus retrieval MCP) lives in the separate repo `fd-legal-search-mcp`; this repo does not host the retrieval implementation.

## Repo layout

| Directory | Contents | Image (`hkccr.ccs.tencentyun.com/finddata-business/`) |
|---|---|---|
| `web/` | React 19 + Vite SPA: `/` landing, `/docs`, `/deploy`, etc. (**4 real pages today, still expanding**) | `fd-lex-web` |
| `server/` | FastAPI server: **51 routes / 7 business modules** (`billing` settlement and ledger, `metering`, `console_api` tenant console, `admin_api` admin console, `esignature`, `distribution`, `matter`), including Logto JWKS validation and the `require_admin` gate | `fd-lex-api` |

> ⚠️ **Correction 2026-11-10:** this section previously said "all skeleton-stage placeholder pages" and "FastAPI server skeleton: `/healthz`, `/api/version`" — **that did not match the code.** The server now carries real money and identity (sub2api idempotent settlement + ledger, metering ingestion, the e-signature fail-closed provider gate, Range distribution); it is not a skeleton. Stale wording makes readers underestimate its risk level (audit 06 §12).
>
> The single source of truth for the database schema is the **alembic migration chain** (`server/alembic/versions/`); `create_all()` at startup is off by default (`METERING_AUTO_CREATE_TABLES=false`).

## Four-entrance plan

| Entrance | Path | Description | Status (measured 2026-11-10) |
|---|---|---|---|
| Landing | `/` | "Lex" brand and product positioning (legal data · applications · models, full-stack and privatizable) | Live (also `/docs`, `/deploy`) |
| Console | `/console` | Tenant / usage / billing / distribution entry | **8 business pages**: Overview / Usage / Billing / Quota / Credentials / Copilot, etc. |
| Admin | `/admin` | Platform back office, panel-role gated | **7 business pages** |
| Platform API | `/api` (server side) | Billing / distribution / admin APIs | **51 routes / 7 modules** (see correction above) |

i18n: i18next bilingual zh/en (one `translation` namespace each), switchable in the nav.

## Local development

server (FastAPI):

```sh
cd server
python3 -m venv .venv && .venv/bin/pip install -e ".[dev]"
.venv/bin/pytest
.venv/bin/uvicorn fd_lex_api.main:app --reload   # http://127.0.0.1:8000
```

web (React + Vite):

```sh
cd web
npm ci
npm run dev        # http://localhost:5173
npm run build      # output in dist/
```

## Release channel

GitHub Actions -> TCR personal edition (`.github/workflows/image.yml`, one workflow with two jobs: web / api).

- Repos: `hkccr.ccs.tencentyun.com/finddata-business/fd-lex-web`, `.../fd-lex-api`
- Tags: `sha-<short hash>` + `main`; provenance off, GHA cache
- The relay node tcr-relay backfills the `ccr` side within 5 minutes
- Recipe: `docs/IMAGE-RELEASE.md` (hard requirement: upstream sources are the default; domestic mirrors are always ARG and default empty)
