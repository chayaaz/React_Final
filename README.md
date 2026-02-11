# Employees App (React + Vite)

## Run
```bash
npm install
npm run dev
```
Open: http://localhost:3000

## API
Primary:
- https://randomuser.me/api/?results=10&seed=google

Fallback (only if primary fails):
- https://monkeys.co.il/api2/wo.php

## Notes
- Favorites saved to localStorage as JSON array under key: `FAVS`
- Favorites page has NO "more info" button (card is clickable instead)
- Details page uses query params:
  `/employee?company=google&index=1`
