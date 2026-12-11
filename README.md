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


## Application Routing

OmniEdu uses React Router for client-side navigation and shared application layouts.

### Routes

| Route | Page |
|---|---|
| `/` | Home |
| `/about` | About |
| `/login` | Login |
| `/apps` | Applications and Services |
| `/dashboard` | Overview |
| `/dashboard/classes` | Class Management |
| `/dashboard/subjects` | Subjects and Curricula |
| `/dashboard/teachers` | Teacher Management |
| `/dashboard/students` | Student Management |
| `/dashboard/schedule` | Weekly Schedule |
| `/dashboard/grades` | Grades Management |
| `/dashboard/attendance` | Attendance Management |
| `*` | Not Found |

### Application Layouts

- `PublicLayout`: Shared layout for public pages.
- `AuthLayout`: Layout for authentication pages.
- `DashboardLayout`: Shared internal application layout with a top navigation bar.

### Navigation Architecture

The application uses a centralized application launcher to access educational management modules.

Internal pages share a top navigation bar instead of a sidebar.

All route paths are defined centrally in `src/constants/routes.ts`.

### Routing Guidelines

- Use `Link` and `NavLink` for internal navigation.
- Use centralized `ROUTES` constants instead of hardcoded paths.
- Use `Outlet` to render pages within shared layouts.
- Keep page-specific logic inside the corresponding page directory.

Authentication and protected routes will be implemented in a later development phase.



## Shared Components

OmniEdu provides reusable components to maintain a consistent design across all application pages.

### UI Components

| Component | Purpose |
|---|---|
| Button | General action buttons |
| IconButton | Icon-based action buttons |
| Card | Content containers |
| Badge | Status and category labels |
| Input | Text and number inputs |
| Select | Dropdown selection |
| Textarea | Multiline text input |
| Checkbox | Boolean selection |
| Modal | Dialogs and forms |
| LoadingSpinner | Loading indicators |
| EmptyState | Empty data messages |
| Alert | Feedback and notification messages |
| StatCard | Statistics and progress indicators |
| Table | Reusable data tables |

### Common Components

| Component | Purpose |
|---|---|
| PageHeader | Page titles, descriptions, breadcrumbs, and actions |
| SearchBar | Search input with clear functionality |
| Pagination | Page navigation and page size selection |
| Avatar | Profile images and initials |

### Usage Guidelines

- Use existing shared components before creating new ones.
- Use TypeScript props to pass data between components.
- Follow the project's design tokens and reference designs.
- Keep component implementations simple and readable.
- Discuss changes to shared components with the team before modifying them.
- Avoid duplicating components across different pages.

UI components are located in `src/components/ui/`.

Common components are located in `src/components/common/`.


## Shared Navigation and Layouts

OmniEdu uses shared navigation components and layouts to maintain a consistent interface across all pages.

### Navigation Components

| Component | Purpose |
|---|---|
| Logo | Displays the OmniEdu brand with public and dashboard variants. |
| PublicNavbar | Provides navigation for public pages. |
| DashboardNavbar | Provides navigation for internal application pages. |
| PageHeader | Displays page titles, descriptions, breadcrumbs, and actions. |

### Layouts

- **PublicLayout:** Used by the home and about pages.
- **AuthLayout:** Used by authentication pages.
- **DashboardLayout:** Used by the application launcher and internal management pages.

### Development Guidelines

- Use shared layouts instead of creating separate navigation bars for each page.
- Use centralized route constants for internal navigation.
- Use PageHeader for internal page headings and actions.
- Keep page-specific content inside its corresponding page component.
- Use responsive layouts for desktop and mobile screens.

### Current Limitations

Global search, notifications, settings, and navigation links without implemented destinations are temporarily disabled. Authentication and API integration will be implemented in later development stages.




## TypeScript Data Models

OmniEdu uses shared TypeScript interfaces and types to maintain consistent data structures across application pages and prepare for Mock API integration.

All data models are located in `src/types/`.

| File | Purpose |
|---|---|
| common.types.ts | Shared education stages and semesters. |
| student.types.ts | Student information and enrollment status. |
| teacher.types.ts | Teacher information and teaching assignments. |
| classroom.types.ts | Classrooms, capacity, and homeroom teachers. |
| subject.types.ts | Academic subjects and curriculum information. |
| attendance.types.ts | Daily and lesson-based attendance records. |
| grade.types.ts | Student assessments and academic grades. |
| schedule.types.ts | Weekly lessons and teaching schedules. |
| user.types.ts | User accounts, roles, and login credentials. |

### Development Guidelines

- Import existing interfaces instead of redefining data structures inside pages.
- Use string identifiers to represent relationships between models.
- Use shared types for common values.
- Calculate derived values when possible to avoid unnecessary data duplication.
- Keep mock data consistent with the defined interfaces.
- Validate business rules when implementing application features.

These models provide the foundation for Mock API integration and do not represent a production database schema.




## Git Workflow

- `main`: Stable releases.
- `develop`: Integration branch.
- `feature/*`: Feature development.
- `fix/*`: Bug fixes.

All feature changes should be submitted through Pull Requests targeting the `develop` branch.








## Database & API Integration

OmniEdu uses Supabase as a simple backend and database provider for educational purposes.

### Database Tables

- students
- teachers
- classrooms
- subjects
- schedule
- grades
- attendance

### Environment Setup

Create a `.env.local` file in the project root and configure the following environment variables:

```env
VITE_SUPABASE_URL=YOUR_SUPABASE_URL
VITE_SUPABASE_PUBLISHABLE_KEY=YOUR_PUBLISHABLE_KEY
```

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

### Service Layer

All database operations are managed through reusable service functions located in `src/services/`.

Each resource supports basic CRUD operations:

- Create
- Read
- Update
- Delete

Example:

```typescript
import { getStudents } from '../services/students.service'

const students = await getStudents()
```

Adjust the import path according to the location of your component.

Components and pages should use the existing service functions instead of accessing Supabase directly.

### Authentication

Supabase Authentication uses email and password.

The authentication service provides:

- `signIn()`
- `signOut()`
- `getCurrentUser()`
- `getSession()`

Team members must use accounts provided by the team leader.

### Database Security

Row Level Security (RLS) is enabled on all database tables.

- Public users can read demonstration data.
- Authenticated users can create, update, and delete records.
- Public user registration should remain disabled.
- Environment files containing local configuration must not be committed.
- Secret and service role keys must never be used in the frontend




## Project Status

Currently under development.



