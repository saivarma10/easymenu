# EasyMenu

Simple restaurant menu management built with Next.js, Prisma, and SQLite (local dev).

## Features

- Public menu at `/?restaurantname=bangalore-kitchen`
- Admin dashboard at `/admin`
- Manage restaurants, categories, menu items, prices, availability, and images
- Password-protected admin area

## Local setup

```bash
npm install
cp .env.example .env
npx prisma migrate dev
npm run db:seed
npm run dev
```

Open:

- Home: [http://localhost:3000](http://localhost:3000)
- Demo menu: [http://localhost:3000/?restaurantname=bangalore-kitchen](http://localhost:3000/?restaurantname=bangalore-kitchen)
- Admin: [http://localhost:3000/admin](http://localhost:3000/admin)

Default admin password (change in `.env`):

```
admin123
```

## Environment variables

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | SQLite locally (`file:./prisma/dev.db`), Postgres in production |
| `ADMIN_PASSWORD` | Password for `/admin/login` |
| `ADMIN_TOKEN` | Session cookie token value |

## AWS Amplify deployment

1. Push this repo to GitHub
2. Connect the repo in AWS Amplify Hosting
3. Amplify uses `amplify.yml`
4. Set environment variables in the Amplify console:
   - `DATABASE_URL` (use a hosted Postgres URL for production)
   - `ADMIN_PASSWORD`
   - `ADMIN_TOKEN`
5. Deploy

For production, replace SQLite with PostgreSQL and configure persistent image storage (S3) instead of local `/public/uploads`.

## Scripts

- `npm run dev` — start dev server
- `npm run build` — production build
- `npm run db:migrate` — run migrations
- `npm run db:seed` — seed demo restaurant
