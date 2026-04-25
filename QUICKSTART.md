# Quickstart — v5 Working Path

## 1. Start Paperclip

```bash
npx paperclipai onboard --yes
curl http://localhost:3100/api/health
```

## 2. Configure repo

```bash
cd san-bernardo-paperclip-global-PAPERCLIP-RUNTIME-v5
chmod +x scripts/*.sh scripts/*.mjs scripts/lib/*.mjs
cp .env.example .env
nano .env
```

Set the absolute path:

```bash
SAN_BERNARDO_PAPERCLIP_ROOT=/absolute/path/to/san-bernardo-paperclip-global-PAPERCLIP-RUNTIME-v5
PAPERCLIP_API_BASE=http://localhost:3100/api
```

## 3. Seed with hierarchy repair

```bash
npm run validate
npm run dry-run
npm run seed:direct
npm run verify:org
```

## 4. If existing company is flat

```bash
curl http://localhost:3100/api/companies
PAPERCLIP_COMPANY_ID=<id> npm run repair:org
PAPERCLIP_COMPANY_ID=<id> npm run verify:org
```

## 5. If you get 403

Paste your logged-in Paperclip browser cookie into `.env`:

```bash
PAPERCLIP_COOKIE='paste full Cookie header'
```

Then:

```bash
PAPERCLIP_COMPANY_ID=<id> npm run repair:org
```

## 6. Last-resort SQL repair

```bash
PAPERCLIP_COMPANY_ID=<id> npm run sql:org
```

Use the generated SQL only if API repair is blocked.
