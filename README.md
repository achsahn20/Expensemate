# ExpenseMate

ExpenseMate is a responsive shared-expense splitter built with Next.js, TypeScript, Tailwind CSS, React hooks, and Lucide icons.

It helps groups track spending, split costs fairly, and generate settlement suggestions so everyone can see who paid, who owes, and how to settle up.

## Features

- Personal local sign-in stored in browser localStorage
- Add, view, and remove group participants
- Add shared expenses with payer and split participant validation
- Live dashboard metrics for total spend, participant count, transaction count, and average expense
- Balance calculation with fair rounding down to paise
- Optimized settlement suggestions to reduce the number of transfers
- Expense history with deletion support
- Exportable plain-text summary report
- Light and dark mode with localStorage persistence
- Responsive layout for mobile, tablet, and desktop

## Tech Stack

- Next.js 15 App Router
- React 18
- TypeScript
- Tailwind CSS
- Lucide React
- Browser localStorage

## Project Structure

```text
expensemate/
|-- app/
|   |-- globals.css
|   |-- layout.tsx
|   `-- page.tsx
|-- components/
|   |-- AddExpenseForm.tsx
|   |-- BalancesPanel.tsx
|   |-- Dashboard.tsx
|   |-- ExpenseHistory.tsx
|   |-- Footer.tsx
|   |-- Header.tsx
|   |-- HeroSection.tsx
|   |-- ParticipantPanel.tsx
|   |-- SettlementPanel.tsx
|   `-- SignInScreen.tsx
|-- hooks/
|   |-- useDarkMode.ts
|   |-- useExpenseStore.ts
|   `-- useLocalSession.ts
|-- types/
|   `-- index.ts
|-- utils/
|   |-- calculations.ts
|   |-- constants.ts
|   |-- format.ts
|   |-- report.ts
|   `-- storage.ts
|-- package.json
|-- tailwind.config.ts
`-- tsconfig.json
```

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open the app:

```text
http://localhost:3000
```

## Verification

Run linting:

```bash
npm run lint
```

Create a production build:

```bash
npm run build
```

## Deployment

The easiest deployment target is Vercel:

1. Push this project to GitHub.
2. Open Vercel and import the GitHub repository.
3. Keep the framework preset as Next.js.
4. Deploy with the default build settings.

Vercel will run:

```bash
npm install
npm run build
```

## Notes

- The app does not require a backend, database, or external authentication provider.
- Session and expense data are stored locally in the user's browser.
- To customize the displayed owner details, update `AUTHOR_NAME` and `CONTACT_EMAIL` in `utils/constants.ts`.
