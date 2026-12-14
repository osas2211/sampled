# @sampled/api

NestJS backend for the Sampled Stellar Testnet prototype. It will hold the
off-chain asset metadata, index registry contract events and serve the REST API
used by the dashboard (see the development plan).

```bash
pnpm --filter @sampled/api dev     # watch mode on http://localhost:4000
pnpm --filter @sampled/api test    # unit tests
pnpm --filter @sampled/api test:e2e
```

Copy `.env.example` to `.env` for local settings.
