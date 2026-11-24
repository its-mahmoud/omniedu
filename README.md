# OmniEdu

OmniEdu is an educational institution management system developed as part of the Team Project 1 university course.

## Technology Stack

- React
- TypeScript
- Vite
- Tailwind CSS v4
- Lucide React
- Cairo Variable Font

## Getting Started

### Install dependencies

`npm install`

### Start the development server

`npm run dev`

### Build for production

`npm run build`

### Run ESLint

`npm run lint`

## Design System

The project uses centralized design tokens defined in `src/index.css`.

| Token | Value |
|---|---|
| Brand | #31D582 |
| Brand Dark | #12784B |
| Navy | #0F1828 |
| Surface | #F3F5F7 |
| Card | #FFFFFF |
| Ink | #131C2E |
| Muted | #687487 |
| Line | #E7EBF0 |

The primary font is Cairo Variable. The application supports Arabic and RTL layouts.

All team members should use the shared design tokens instead of hardcoded colors.

## Git Workflow

- `main`: Stable releases.
- `develop`: Integration branch.
- `feature/*`: Feature development.
- `fix/*`: Bug fixes.

All feature changes should be submitted through Pull Requests targeting the `develop` branch.

## Project Status

Currently under development.