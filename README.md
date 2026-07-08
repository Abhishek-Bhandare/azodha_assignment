# Azodha Onboarding App

A simple React + Redux onboarding flow with local persistence and form validation.

## Features

- Login page with demo credentials
- Multi-step onboarding flow
- Redux-based state management
- Local storage persistence for resume behavior
- Validation for each onboarding step
- Home page showing completed onboarding details and uploaded profile picture

## Demo credentials

- Username: `user123`
- Password: `password123`

## Installation

```bash
npm install
```

## Run locally

```bash
npm run dev -- --host 0.0.0.0
```

Then open http://localhost:5173 (or the port shown by Vite).

## Build

```bash
npm run build
```

## Notes

- The app uses localStorage to keep onboarding progress in the browser.
- Logging in again starts a fresh onboarding flow and clears previous form data.
