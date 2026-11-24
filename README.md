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

| Token       | Value     |    tailwind Class  |
| ----------  | -------   |  ----------------- | 
| Brand       | #31D582 |    bg-brand        |
| Brand Dark  | #12784B |    
| Navy        | #0F1828 |    bg-navy         |
| Surface     | #F3F5F7 |    bg-surface      |
| Card        | #FFFFFF |    bg-card         |
| Ink         | #131C2E |    text-ink        |
| Muted       | #687487 |    text-muted      |
| Line        | #E7EBF0 |    border-line     |
| Cards Shadow|           |    shadow-card     |
| Cairo Font  |           |    font-sans       |
| Padding     |   16px    |    p-space-md      |


The primary font is Cairo Variable. The application supports Arabic and RTL layouts.

All team members should use the shared design tokens instead of hardcoded colors.

## Project Structure

```text
src/
├── assets/
│   ├── icons/
│   └── images/
├── components/
│   ├── common/
│   ├── layout/
│   └── ui/
├── constants/
├── hooks/
├── layouts/
├── pages/
│   ├── about/
│   ├── apps/
│   ├── attendance/
│   ├── auth/
│   ├── classes/
│   ├── dashboard/
│   ├── grades/
│   ├── home/
│   ├── schedule/
│   ├── students/
│   ├── subjects/
│   └── teachers/
├── routes/
├── services/
├── types/
├── utils/
├── App.tsx
├── index.css
└── main.tsx
```

### Directory Responsibilities

| Directory            | Responsibility                            |
| -------------------- | ----------------------------------------- |
| `assets/`            | Static images, icons, and branding assets |
| `components/ui/`     | Reusable UI components                    |
| `components/common/` | Shared application components             |
| `components/layout/` | Navbar, Sidebar, and Footer               |
| `constants/`         | Shared application constants              |
| `hooks/`             | Custom React hooks                        |
| `layouts/`           | Application layout wrappers               |
| `pages/`             | Feature-specific pages and components     |
| `routes/`            | Application routing configuration         |
| `services/`          | Mock API communication                    |
| `types/`             | TypeScript interfaces and types           |
| `utils/`             | Reusable utility functions                |

### Naming Conventions

| Category    | Convention                | Example               |
| ----------- | ------------------------- | --------------------- |
| Directories | lowercase                 | `students/`           |
| Components  | PascalCase                | `StudentCard.tsx`     |
| Pages       | PascalCase + Page         | `StudentsPage.tsx`    |
| Layouts     | PascalCase + Layout       | `DashboardLayout.tsx` |
| Hooks       | camelCase with use prefix | `useStudents.ts`      |
| Services    | camelCase + Service       | `studentService.ts`   |
| Types       | lowercase + .types.ts     | `student.types.ts`    |
| Utilities   | camelCase                 | `formatDate.ts`       |
| Constants   | UPPER_SNAKE_CASE          | `API_BASE_URL`        |

### Development Guidelines

- Keep page-specific components inside their corresponding page directory.
- Place reusable components in the shared components directory.
- Use centralized design tokens instead of hardcoded colors.
- Define appropriate TypeScript types for component props and API responses.
- Avoid unnecessary code duplication.
- Follow the established naming conventions.
- Remove `.gitkeep` files when their directories contain actual source files.

## Git Workflow

- `main`: Stable releases.
- `develop`: Integration branch.
- `feature/*`: Feature development.
- `fix/*`: Bug fixes.

All feature changes should be submitted through Pull Requests targeting the `develop` branch.

## Project Status

Currently under development.
