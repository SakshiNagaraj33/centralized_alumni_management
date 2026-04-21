# Frontend — Alumni Engagement Platform

React app (Vite) for the Alumni Engagement Platform with obligation model UI.

## Setup

1) Configure backend URL (optional)

- Copy `env.example` → `.env`

2) Install & run

```bash
npm install
npm run dev
```

## Pages

- `/login`
- `/register`
- `/dashboard` (role-based)
- `/events` (alumni create event locked until **3** contribution units)
- `/contribution-status` (alumni)
- `/alumni-search`
- `/chat` (stub)
- `/admin/contribution` (admin verifies contributions)
