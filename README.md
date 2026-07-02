# Project Portfolio Management System

An internship-evaluation frontend project built with React, Vite, and Material UI.

## Tech Stack

- React 19 + JavaScript (no TypeScript)
- Vite
- Material UI v9 (`@mui/material`, `@mui/icons-material`)
- MUI X DataGrid, MUI X Charts, MUI X Date Pickers
- React Hook Form + Zod (`@hookform/resolvers`)
- React Router DOM
- Context API (Auth, Projects, Theme Mode)
- localStorage persistence
- notistack (toast/snackbar notifications)

## Getting Started


npm install
npm run dev


Then open the printed local URL (usually `http://localhost:5173`).

To create a production build:


npm run build
npm run preview


## First Run

1. You'll land on **Sign In**. Since there's no backend, click **Create one** to sign up first.
2. Fill out the sign-up form — your account is stored in `localStorage`.
3. Sign in with the same credentials.
4. The Projects page is pre-seeded with 8 sample projects so the Dashboard and charts have data immediately.

## Folder Structure
`
src/
  app/theme/           -> theme.js (single source of truth for all colors)
  components/
    common/             -> Breadcrumbs, LoadingState, EmptyState, ConfirmDialog, StatusChip
    layout/             -> DashboardLayout, TopAppBar, SidebarContent, AuthLayout
    forms/              -> RHF-connected reusable inputs (TextField, Select, DatePicker, Autocomplete)
    dashboard/          -> SummaryCard
    tables/             -> ProjectsDataGrid
    charts/             -> ProjectsByCategoryChart, ProjectsByStatusChart
  pages/
    auth/               -> SignUpPage, SignInPage
    dashboard/          -> DashboardPage
    projects/           -> ProjectsPage, AddProjectPage (+ steps/), ProjectDetailPage
    profile/            -> ProfilePage
  context/              -> AuthContext, ProjectContext, ThemeModeContext
  hooks/                -> useDebouncedValue
  routes/                -> AppRoutes, ProtectedRoute
  schemas/               -> authSchema.js, projectSchema.js (Zod)
  utils/                 -> localStorage.js, storageKeys.js
  data/                  -> seedProjects.js (dummy data)


## Theming

Every color in the app is read from "theme.palette". — nothing is hardcoded.
Open `src/app/theme/theme.js` and change any value in the `tokens` object (or
the `palette` block) and the entire application updates automatically,
including the dark mode variant (toggle via the moon/sun icon in the top bar).

## Notes

- Authentication is a **mock**, entirely backed by `localStorage` — there is no real backend or password hashing. Do not use real passwords.
- The Add Project form autosaves a draft to `localStorage` as you type, and clears it on successful submit.
- Deleting a project asks for confirmation via a reusable dialog.

-**Author**
Alisha Akhtar
