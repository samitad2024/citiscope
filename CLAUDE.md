---
description: Claude configuration for the Citiscope monorepo
---

# CLAUDE

## About This Project

Citiscope is a modern monorepo project built with:
- **Turbo** - High-performance build system for monorepos
- **pnpm** - Fast, disk space efficient package manager
- **Next.js 16** - React framework for production
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS 4** - Utility-first CSS framework

## Project Structure

```
citiscope/
├── apps/
│   ├── admin/    # Admin dashboard
│   ├── client/   # Client application
│   └── editor/   # Editor application
├── packages/
│   ├── ui/       # Shared UI components
│   ├── api/      # API utilities
│   ├── db/       # Database utilities
│   ├── eslint-config/    # ESLint configuration
│   ├── typescript-config/ # TypeScript configuration
│   └── mock-backend/     # Mock backend server
└── README.md
```

## Key Commands

- `pnpm install` - Install all dependencies
- `pnpm dev` - Start all apps in development mode
- `pnpm build` - Build all apps
- `pnpm lint` - Lint all apps
- `pnpm format` - Format code with Prettier
- `pnpm clean` - Clean all build artifacts

## Development Guidelines

1. **Apps** - Each app is a standalone Next.js application with its own config
2. **Packages** - Shared code that can be used across all apps
3. **Turbo** - Automatically handles dependencies and caching for fast builds
4. **pnpm Workspaces** - Enables efficient monorepo management

## Adding New Packages

Create a new package in `packages/` with:
- `package.json` - Package metadata
- `src/` or `index.ts` - Source code
- `README.md` - Package documentation

## Adding New Apps

Create a new app in `apps/` with:
- `package.json` - App metadata
- `app/` - Next.js app directory
- `public/` - Static assets
- `tsconfig.json` - TypeScript configuration
- `next.config.ts` - Next.js configuration

## Notes

- Use workspace imports: `import { Button } from '@citiscope/ui'`
- Run tasks across monorepo: `pnpm -r --filter="<package>" <command>`
- Use Turbo caching for faster builds: `turbo run build --cache`
