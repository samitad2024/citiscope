# Citiscope Monorepo

A modern monorepo built with [Turbo](https://turbo.build) and [pnpm](https://pnpm.io).

## Structure

```
apps/
  ├── admin/    # Admin dashboard application
  ├── client/   # Client application
  └── editor/   # Editor application

packages/
  ├── api/               # API utilities
  ├── db/                # Database utilities
  ├── eslint-config/     # Shared ESLint configuration
  ├── mock-backend/      # Mock backend server
  ├── typescript-config/ # Shared TypeScript configuration
  └── ui/                # Shared UI component library
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- pnpm 8.6.0+

### Installation

```bash
pnpm install
```

### Development

Start all applications in development mode:

```bash
pnpm dev
```

Build all applications:

```bash
pnpm build
```

Run linting:

```bash
pnpm lint
```

Format code:

```bash
pnpm format
```

## Apps

### Admin
Admin dashboard application located at `apps/admin`.

```bash
cd apps/admin && pnpm dev
```

### Client
Client application located at `apps/client`.

```bash
cd apps/client && pnpm dev
```

### Editor
Editor application located at `apps/editor`.

```bash
cd apps/editor && pnpm dev
```

## Packages

Shared packages used across the monorepo:

- **@citiscope/ui** - Reusable UI components
- **@citiscope/api** - API utilities
- **@citiscope/db** - Database utilities
- **eslint-config-custom** - Shared ESLint config
- **typescript-config-custom** - Shared TypeScript config
- **mock-backend** - Mock backend for development

## License

MIT
