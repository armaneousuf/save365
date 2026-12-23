# Save365

A 365-day saving challenge tracker — save **Tk 1 on day 1, Tk 2 on day 2, and so on up to Tk 365 on day 365**. The total target for the year is **Tk 66,795**. Tap a day box to mark it as saved and watch your progress add up.

## Features

- **365-day grid** — tap any day box to save that day's amount. Saved days are marked and can't be tapped again.
- **Live progress header** — shows total saved (Tk), days completed out of 365, and the remaining amount.
- **Undo last** — remove the most recently saved day with one click.
- **LocalStorage persistence** — your progress is saved automatically in the browser's `localStorage`, so it survives page refreshes and browser restarts.
- **Responsive design** — works on mobile and desktop.

## Tech Stack

- [React](https://react.dev/) 19
- [Vite](https://vite.dev/) 8
- [Tailwind CSS](https://tailwindcss.com/) 4
- [ESLint](https://eslint.org/)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended) and npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`) in your browser.

### Build

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## How It Works

- `src/App.jsx` owns the challenge state: the list of saved days and the total target (`66795`).
- Tapping a box in `src/components/Boxes.jsx` appends that day's number to the saved list.
- The saved days are persisted to `localStorage`, so your progress is restored when you reopen the app.
- "Undo last" removes the last saved day and updates the stored progress.

## Project Structure

```
save365/
├── public/                 # Static assets
├── src/
│   ├── components/
│   │   └── Boxes.jsx       # 1–365 day grid
│   ├── App.jsx             # Header, totals, undo & app state
│   ├── index.css           # Tailwind theme & global styles
│   └── main.jsx            # React entry point
├── index.html
├── package.json
├── vite.config.js
└── README.md
```