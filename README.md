# Equipment Maintenance System

An admin interface for planning equipment maintenance and keeping safety records.

> This repository contains the frontend. Screens use sample data and are not connected to an API.

## Screens

- Sign in and password recovery
- Dashboard
- User list, user creation and user changes
- Preventive maintenance tasks
- Equipment history
- Safety precautions and records
- Notifications

## Tech stack

React, Vite, Tailwind CSS, React Router, Lucide and React Icons

## Setup

```bash
git clone https://github.com/Harshit2539/Equipment_Maintainance_System.git
cd Equipment_Maintainance_System
npm ci
npm run dev
```

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build for production into `dist/` |
| `npm run lint` | Run ESLint |

## Project structure

```text
src/
├── components/   Header, sidebar and shared layout
├── layout/       Layout wrapped around the signed-in pages
├── pages/        One file per screen
└── App.jsx       Routes
```
