# DAURIN Customer App

React customer app built with Vite and Tailwind CSS. Includes pickup scheduling, local request history, wallet, profile screens, and a first-use guide with an interactive, highlighted app tour (reopen it from the “Panduan” button).

## Source structure

- `src/App.jsx` owns shared app state and page navigation.
- `src/pages/` contains the home, pickup, pickup-detail, wallet, and profile screens.
- `src/components/` contains reusable layout and UI components.
- `src/data/` contains material rate data; `src/lib/` contains storage and formatting helpers.
- `styles.css` contains the shared design system and Tailwind layers.

Install dependencies and start the development server:

```powershell
npm install
npm run dev
```

Open the local URL printed by Vite. Create a production build with `npm run build`.

Requests are stored in the browser only. Customer accounts, couriers, weighing, payments, and admin services are not connected. The wallet starts at zero; no real pickup or withdrawal is sent.
