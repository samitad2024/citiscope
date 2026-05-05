---
description: Claude configuration for the admin app
---

# CLAUDE

## Admin Dashboard

The admin application is a comprehensive dashboard built with Next.js 16 and React 19.

### Key Features

- **IoT Monitoring** - Real-time IoT device tracking
- **Issue Management** - Track and manage issues
- **User Management** - User administration
- **Notifications** - System notifications
- **Dashboard** - Analytics and overview
- **Map View** - Geographic visualization with Leaflet

### Technologies

- React 19 with hooks
- Next.js 16 App Router
- Tailwind CSS 4
- Zustand for state
- React Query for data fetching
- Recharts for visualization

### Folder Structure

- `src/app/` - Next.js pages and layouts
- `src/components/admin/` - Admin-specific components
- `src/data/` - Mock data
- `src/lib/` - Utilities
- `src/types/` - TypeScript definitions

### Running the App

```bash
pnpm dev
```

The app will start on http://localhost:3000
