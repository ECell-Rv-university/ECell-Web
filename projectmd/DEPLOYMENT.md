# Deployment Guide

## Delivery model

The application is hosted on Vercel and deployed through GitHub Actions. Pull requests to `main` receive preview deployments; pushes to `main` trigger production deployment. `vercel.json` declares the Next.js framework and `.next` output directory.

The repository is also configured to run on Cloudflare Workers through the OpenNext adapter (see [Cloudflare Workers](#cloudflare-workers)). No GitHub workflow in this repository deploys to Cloudflare; those deployments are run from the npm scripts or from Cloudflare's own Git integration.

## Continuous integration

`.github/workflows/ci.yml` runs on pull requests targeting `main` (and is reused by `vercel-cd.yml` on pushes to `main`). It uses Node from `.nvmrc` (Node 24) and runs four parallel checks:

1. **Typecheck** — `npm run typecheck`
2. **Lint** — `npm run lint -- --max-warnings=0`
3. **Test** — `npm test`
4. **Build** — `npm run build`

A change should not be considered release-ready until all four checks pass.

## Pull-request previews

`.github/workflows/pr-cd.yml` runs on same-repo pull requests to `main` (opened, synchronized, or reopened), cancelling superseded runs for the same PR. It uses the GitHub `Preview` environment, builds and deploys to Vercel, and updates a single preview-link comment on the pull request.

Use the preview to review responsive layout, interactions, external links, metadata, event facts, and animation behavior before merge.

## Production

`.github/workflows/vercel-cd.yml` runs on pushes to `main` (and supports manual `workflow_dispatch`). It calls `ci.yml` first so production deploys are gated on typecheck, lint, tests, and build, queues overlapping runs instead of cancelling in-flight deploys, and deploys to the GitHub `Production` environment with `vercel --prod`.

Do not push directly to `main`. Merge a reviewed pull request after CI and preview validation.

## Required GitHub secrets

Configure these in repository Actions secrets:

- `VERCEL_TOKEN`
- `VERCEL_ORG_ID`
- `VERCEL_PROJECT_ID`

Never commit their values. `.vercel/project.json` is a local project link and `.vercel/` is ignored; it is not the source for public documentation.

## Cloudflare Workers

| File | Purpose |
| --- | --- |
| `open-next.config.ts` | OpenNext adapter config; no incremental cache is configured because the site is fully static |
| `wrangler.jsonc` | Worker name (`ecell-web`), compatibility flags, static asset and image bindings, observability |
| `public/_headers` | Edge cache headers for immutable `/_next/static/*` assets |
| `scripts/deploy-cloudflare.mjs` | Runs `opennextjs-cloudflare deploy` with `WRANGLER_CI_MATCH_TAG` unset, working around a Workers Builds preview-branch bug (cloudflare/workers-sdk#15682) |
| `.dev.vars.example` | Template for local Worker variables (`.dev.vars*` is ignored) |

Commands:

```bash
npm run preview            # build with OpenNext and run locally in the Workers runtime
npm run deploy             # build and deploy
npm run deploy:cloudflare  # deploy an existing OpenNext build via the wrapper script
npm run upload             # build and upload a version without promoting it
```

`next.config.ts` calls `initOpenNextCloudflareForDev()` so `next dev` exposes Cloudflare bindings locally. Generated `.open-next/` and `.wrangler/` directories are ignored.

## Release checklist

- Typecheck, lint, tests, and production build pass.
- The Vercel preview was reviewed on mobile and desktop.
- Public content, dates, contact details, and outbound links were verified.
- Metadata and social preview content match the page.
- No secret or local `.vercel` data is in the diff.
- Redirects and sitemap entries were updated if routes changed.
- No unexpected browser console or hydration errors occur.
- Analytics and Speed Insights remain mounted in the root layout.
- The production deployment status is successful after merge.

## Rollback and recovery

Use Vercel's deployment history to promote or restore a known-good deployment, then revert the faulty repository change through the normal Git workflow. Avoid rewriting shared Git history. After recovery, reproduce the issue from the failed commit and add the missing validation where practical.

Exact Vercel retention, promotion, and access policies are configured outside this repository and must be confirmed in the Vercel project settings.

## Current operational notes

- Deployment workflows install the latest Vercel CLI globally rather than pinning a version. This can change build behavior independently of repository commits.
- Workflows perform `npm run build` and later `vercel build`, so deployment includes two build phases.
- Branch protection, required-check policy, and Vercel native Git integration cannot be determined from repository files.
- Application source currently has no runtime environment-variable dependency.
- The manifest does not imply offline availability; there is no service worker or cache strategy.