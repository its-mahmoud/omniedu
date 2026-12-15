# OmniEdu

OmniEdu is an Arabic, right-to-left educational institution management system developed for the **Team Project 1** university course. It brings academic and administrative activities together in one web application, with a shared interface and a Supabase backend.

## Features

| Module | Main functionality |
| --- | --- |
| Public website | Home, About and Contact pages |
| Authentication | Email/password sign-in, session handling, protected routes and sign-out |
| Applications | Searchable launcher with category filters and links to available modules |
| Dashboard | Student, teacher and classroom statistics, daily attendance rate, weekly absence and recent attendance records |
| Classrooms | Create and edit classrooms, assign homeroom teachers, filter records and monitor capacity |
| Teachers | Manage teacher records, search and filter teaching staff |
| Students | Manage student records and enrollment information, search and filter students |
| Subjects | Create and edit subjects, assign coordinators and associate classrooms |
| Schedule | Manage weekly lessons, filter schedules and check scheduling conflicts |
| Grades | Record and edit assessment results, filter records and calculate academic statistics |
| Attendance | Record daily and lesson-based attendance, filter by date and classroom, and calculate attendance statistics |

## Technology Stack

- React 19 and TypeScript 6
- Vite 8
- Tailwind CSS 4
- React Router DOM 7
- Supabase (PostgreSQL and Authentication)
- Lucide React icons and Cairo Variable font
- ESLint

## Getting Started

### Prerequisites

- Node.js 22.12 or later (a supported LTS release is recommended).
- npm and Git.
- Access to the configured OmniEdu Supabase project and an authorized test account.

### Installation

```bash
git clone https://github.com/its-mahmoud/omniedu.git
cd omniedu
npm ci
```

Create `.env.local` in the project root using `.env.example` as a template:

```env
VITE_SUPABASE_URL=YOUR_SUPABASE_PROJECT_URL
VITE_SUPABASE_PUBLISHABLE_KEY=YOUR_SUPABASE_PUBLISHABLE_KEY
```

Use the project's public client key, never a secret or service-role key. Keep local environment files and account credentials out of Git.

Start the development server:

```bash
npm run dev
```

Open the local URL printed by Vite. Sign in with an account created in Supabase Auth.

### Available Commands

| Command | Purpose |
| --- | --- |
| `npm ci` | Install dependencies from the lockfile |
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and build for production |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the production build locally |

The production output is in `dist/`. A static hosting service must redirect client-side application routes to `index.html` for direct navigation and page refreshes to work.

## Project Structure

```text
src/
├── assets/       # Shared assets
├── components/
│   ├── common/   # PageHeader, SearchBar, Pagination, Avatar
│   ├── layout/   # Logo and navigation bars
│   └── ui/       # Reusable forms, buttons, cards, tables and dialogs
├── constants/    # Routes, navigation and academic calendar
├── hooks/        # Reserved for shared hooks
├── layouts/      # Public, authentication and dashboard layouts
├── pages/        # Feature pages and page-specific components
├── routes/       # AppRouter and lazy-loaded routes
├── services/     # Supabase client, authentication and data operations
├── types/        # Shared TypeScript data models
├── utils/        # Reserved for shared utilities
├── App.tsx
├── index.css     # Global styling and design tokens
└── main.tsx
```

Pages use shared components and typed service functions to access Supabase. Navigation paths are defined in `src/constants/routes.ts`. Page modules are loaded on demand using `React.lazy` and `Suspense`.

## Application Routes

| Route | Page | Access |
| --- | --- | --- |
| `/` | Home | Public |
| `/about` | About | Public |
| `/contact` | Contact | Public |
| `/login` | Login | Public |
| `/apps` | Applications | Authenticated |
| `/dashboard` | Overview | Authenticated |
| `/dashboard/classes` | Classrooms | Authenticated |
| `/dashboard/subjects` | Subjects | Authenticated |
| `/dashboard/teachers` | Teachers | Authenticated |
| `/dashboard/students` | Students | Authenticated |
| `/dashboard/schedule` | Weekly schedule | Authenticated |
| `/dashboard/grades` | Grades | Authenticated |
| `/dashboard/attendance` | Attendance | Authenticated |
| `*` | Not found | Public |

`DashboardLayout` listens for authentication state changes and redirects users without a session to the login page. The dashboard navigation starts with Applications, which provides access to the management modules.

## Database and Authentication

The service layer in `src/services/` connects to the following Supabase tables:

| Table | Purpose |
| --- | --- |
| `students` | Student and enrollment information |
| `teachers` | Teaching staff information |
| `classrooms` | Classes, capacity and homeroom assignments |
| `subjects` | Subjects, curriculum and classroom associations |
| `schedule` | Weekly lesson assignments |
| `grades` | Assessments and student results |
| `attendance` | Daily and lesson-based attendance records |

Data models are defined in `src/types/`. Services provide read, create and update operations, with delete operations where implemented. The authentication service exposes `signIn`, `signOut`, `getCurrentUser` and `getSession`.

This source archive does not include SQL migrations or seed scripts. To use a new Supabase project, obtain the existing database schema, constraints, policies and any required demonstration data from the team before configuring the client.

Database access must be enforced by Supabase Row Level Security (RLS), not by frontend route protection alone. The original project documentation describes public reads for demonstration data and authenticated writes; the live policies and registration settings should be checked before deployment. Use fictional demonstration records rather than real student information, and restrict access appropriately before any real-world use.

### Academic Calendar

`src/constants/academicCalendar.ts` defines the demonstration academic year 2026/2027. Weeks begin on Sunday. The calendar is used to determine academic periods and match lesson-based attendance to the appropriate schedule.

| Semester | Start | End |
| --- | --- | --- |
| First | 2026-09-13 | 2027-01-28 |
| Second | 2027-02-07 | 2027-06-17 |

These dates are illustrative and should be replaced with the institution's approved calendar before real-world use.

## Design System

The application uses Arabic RTL layouts, the Cairo font, shared UI components and design tokens in `src/index.css`. Reuse existing components and tokens, use Lucide React for interface icons, and keep feature-specific logic in the corresponding page directory.

## Team and Contributions

| Team member | Main contributions |
| --- | --- |
| Mahmoud Damouni | Team leadership, project foundation, Supabase integration, teachers, students, schedule, grades, attendance and final integration |
| Aseel Rafe Disi | Login, dashboard, classroom management and Supabase integration for assigned pages |
| Maram Nahla | Home, About, Contact, subjects and applications dashboard |

The team reviewed contributions through pull requests and collaborated on final fixes and improvements.

## Git Workflow

- `main`: Stable submission and release branch.
- `develop`: Integration branch for team contributions.
- `feature/*`: Feature development.
- `fix/*` and `refactor/*`: Fixes and improvements.

Changes are reviewed through pull requests targeting `develop`. Run the build and lint checks before merging. The final reviewed version is promoted from `develop` to `main`.

## Testing

The project uses TypeScript compilation, production builds, ESLint and manual functional testing. Before submission, verify sign-in and sign-out, protected routes, navigation, data persistence, academic filters, classroom capacity, schedule conflicts, grades and daily/lesson attendance. No automated end-to-end test suite is included in this version.

## Known Limitations

- The contact form validates inputs locally but does not send messages.
- Password recovery is not implemented; session persistence uses Supabase's default behavior.
- Advanced reports, parent communication and school transport modules are unavailable in this version.
- Global search, notifications and settings controls are not implemented.
- The academic calendar is illustrative; live database policies and production security require separate verification.
- Export and print actions are intentionally excluded from the final interface.

## Project Status

The planned academic management modules have been implemented and integrated for the university course. The project is an educational demonstration, not a production-ready school information system.
