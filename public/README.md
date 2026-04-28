c# Habit Tracker

A mobile-first Progressive Web App for tracking daily habits, built with Next.js, React, TypeScript, and Tailwind CSS.



# Project Overview

Habit Tracker allows users to:

* Sign up and log in locally
* Create, edit, and delete habits
* Mark habits complete for today
* View and track daily streaks
* Persist all data using localStorage

The app works offline after the first load using a service worker.



# Setup Instructions

1. Clone the repository
2. Navigate into the project folder:

```bash
cd habit-tracker
```

3. Install dependencies:

```bash
npm install
```



# Run Instructions

Start development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
npm start
```



# Test Instructions

Run unit tests:

```bash
npm run test:unit
```

Run integration tests:

```bash
npm run test:integration
```

Run end-to-end tests:

```bash
npm run test:e2e
```

Run all tests:

```bash
npm test
```



# Local Persistence Structure

All data is stored in localStorage using these keys:

* habit-tracker-users → registered users
* habit-tracker-session → active session or null
* habit-tracker-habits → all habits



# PWA Support

* public/manifest.json defines app metadata, icons, and theme colors
* public/sw.js caches the app shell after first visit
* Service worker is registered in app/sw-register.tsx
* App works offline after initial load using cached assets
* No hard crash occurs when offline



# Trade-offs and Limitations

* Passwords stored in plain text (no backend authentication)
* No database (fully localStorage-based)
* Data is lost if browser storage is cleared
* PWA icons are basic placeholders
* Offline support is limited to cached app shell only



# Test File Map

tests/unit/slug.test.ts → slug generation
tests/unit/validators.test.ts → habit name validation
tests/unit/streaks.test.ts → streak calculation
tests/unit/habits.test.ts → toggle completion logic
tests/integration/auth-flow.test.tsx → signup/login flow
tests/integration/habit-form.test.tsx → CRUD habit operations
tests/e2e/app.spec.ts → full app flow including offline behavior
