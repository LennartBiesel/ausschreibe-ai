# Ausschreib.ai Dashboard - AI Coding Instructions

## Project Architecture

This is a **React 19 + TypeScript + Vite** admin dashboard using **ShadcnUI** components built on **TailwindCSS v4** and **RadixUI**. The project follows a feature-based architecture with strict typing and modern patterns.

### Key Technology Stack
- **Routing**: TanStack Router (file-based with `routeTree.gen.ts`)
- **State Management**: Zustand (`src/stores/`) + React Query for server state  
- **UI Components**: ShadcnUI + custom variants using `class-variance-authority`
- **Authentication**: Clerk integration (partial implementation)
- **Forms**: React Hook Form + Zod validation
- **Icons**: Tabler Icons + Lucide React

## Development Commands

```bash
pnpm dev          # Start dev server
pnpm build        # TypeScript check + Vite build
pnpm lint         # ESLint check
pnpm format       # Prettier formatting
pnpm knip         # Dead code detection
```

## Architecture Patterns

### Feature-Based Structure
- Each feature lives in `src/features/[feature]/` with its own `components/`, `data/`, `context/`
- Features export a default component (e.g. `src/features/dashboard/index.tsx`)
- Shared components in `src/components/` (layout, UI primitives)

### Layout System
- **AuthenticatedLayout**: Main wrapper with sidebar + search context
- **Header/Main**: Standard page structure - see `src/features/dashboard/index.tsx`
- **AppSidebar**: Collapsible sidebar with data from `src/components/layout/data/sidebar-data.ts`

### Routing Convention
- File-based routing with TanStack Router
- Routes in `src/routes/` with `__root.tsx` as root layout
- Authenticated routes under `_authenticated/`
- Auto-generated `routeTree.gen.ts` - never edit manually

### Component Patterns
- **UI Components**: Located in `src/components/ui/` - these are ShadcnUI components with CVA variants
- **Compound Components**: Like `TasksProvider` wrapping feature-specific context
- **CSS Classes**: Use `cn()` utility from `src/lib/utils.ts` for conditional classes

### State Management
- **Global Auth**: `useAuthStore` (Zustand) in `src/stores/authStore.ts`
- **Server State**: React Query with custom error handling in `src/main.tsx`
- **Feature State**: Local context providers (e.g. `TasksProvider`, `SearchProvider`)

### Data Handling
- Mock data in feature `data/` folders (e.g. `src/features/tasks/data/tasks.ts`)
- Axios for HTTP with global error handling via `handleServerError`
- React Query with retry logic based on status codes

## Critical Conventions

### Import Paths
- Always use `@/` alias for absolute imports from `src/`
- UI components: `@/components/ui/button`
- Features: `@/features/dashboard`
- Utils: `@/lib/utils`, `@/utils/handle-server-error`

### Icon Usage
- Tabler Icons: `import { IconLayoutDashboard } from '@tabler/icons-react'`
- Lucide: `import { Command } from 'lucide-react'`
- Custom SVG assets in `src/assets/`

### Styling
- TailwindCSS v4 with custom CSS properties
- Dark/light mode via `ThemeProvider` context
- Responsive sidebar: `peer-data-[state=collapsed]:w-[calc(100%-var(--sidebar-width-icon)-1rem)]`

### Form Patterns
- React Hook Form + Zod schemas
- Toast notifications via Sonner: `import { toast } from 'sonner'`
- Error handling through `handleServerError` utility

## Key Files to Reference
- `src/main.tsx`: App initialization, React Query setup, error boundaries
- `src/components/layout/authenticated-layout.tsx`: Main layout structure
- `src/components/layout/data/sidebar-data.ts`: Navigation configuration
- `src/features/tasks/index.tsx`: Example of complete feature implementation
- `vite.config.ts`: Build configuration with TanStack Router plugin
