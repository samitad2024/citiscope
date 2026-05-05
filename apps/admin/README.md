# Admin App

Admin dashboard application for Citiscope - built with Next.js 16, React 19, and Turbo.

## Features

- Next.js 16 with App Router
- React 19 & React DOM 19
- TypeScript support
- Tailwind CSS 4 for styling
- React Query for data fetching
- Zustand for state management
- Recharts for data visualization
- Leaflet & React Leaflet for mapping
- ESLint for code quality

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm 8.6.0+

### Installation

From the root of the monorepo:

```bash
pnpm install
```

### Development

Start the admin app in development mode:

```bash
pnpm dev
```

Or from this directory:

```bash
pnpm dev -r --filter=admin
```

### Building

Build the admin app:

```bash
pnpm build
```

### Project Structure

```
src/
  ├── app/           # Next.js App Router pages
  ├── components/    # React components
  │   └── admin/     # Admin-specific components (Navbar, Sidebar)
  ├── data/          # Mock data files
  ├── lib/           # Utility functions
  └── types/         # TypeScript type definitions
```

## Components

### Admin Components
- **Navbar** - Top navigation bar
- **Sidebar** - Left sidebar navigation

## Data Files

- `iot.ts` - IoT device data
- `issues.ts` - Issues/tickets data
- `notifications.ts` - Notifications data
- `users.ts` - User data

## Technologies

- **Framework**: Next.js 16.2.1
- **Runtime**: React 19.2.4
- **UI Components**: Lucide React, Tailwind CSS
- **State Management**: Zustand 5.0.12
- **Data Fetching**: TanStack React Query 5.96.2
- **Charting**: Recharts 3.8.1
- **Mapping**: Leaflet 1.9.4, React Leaflet 5.0.0
- **Type Checking**: TypeScript 5

## Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint

## License

MIT
