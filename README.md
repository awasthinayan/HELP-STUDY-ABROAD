# Next.js DummyJSON App (Starter)

## Features
- Next.js (Pages router)
- MUI for UI
- Zustand for state management
- NextAuth (Credentials) using DummyJSON auth endpoint
- Users & Products listing with pagination, search, and detail pages
- Client-side caching via Zustand

## Setup
1. Install dependencies:
```bash
npm install
# or
yarn
```

2. Create `.env.local` in project root with:
```
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_secret_here
```

3. Run dev:
```bash
npm run dev
```

4. Open http://localhost:3000

## Notes
- Credentials for DummyJSON (example):
  - username: `kminchelle`
  - password: `0lelplR`
  (See https://dummyjson.com/docs/auth)
- Token returned by DummyJSON is stored in Zustand and available to authenticated pages.
- This is a minimal starter; you can expand styles/components as needed.

