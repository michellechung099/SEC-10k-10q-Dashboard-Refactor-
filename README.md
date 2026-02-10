## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000/dashboard](http://localhost:3000/dashboard) with your browser to see the result.

## Refactor (learning)

- **TanStack Query**
  Company search and 10-K/10-Q list use `useQuery` and `useInfiniteQuery`
  hooks in `pages/dashboard/hooks/`.

- **Service layer**
  client-side API calls in `services/dashboard-services.ts` for reuse and separation from UI.

- **API endpoints**
  API route handlers in `pages/api` called by the service layer

- **Cursor-based pagination**
  Pagination uses `filingDate` as cursor (via `paginateDataByCursor`) to avoid duplicates and keep ordering stable.
