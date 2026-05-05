# Client App

Client application for Citiscope - built with Next.js 16, React 19, and Turbo.

## Features

- Next.js 16 with App Router
- React 19 & React DOM 19
- TypeScript support
- Tailwind CSS 4 for styling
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

Start the client app in development mode:

```bash
pnpm dev
```

Or from this directory:

```bash
pnpm dev -r --filter=client
```

### Building

Build the client app:

```bash
pnpm build
```

## Technologies

- **Framework**: Next.js 16.2.1
- **Runtime**: React 19.2.4
- **Styling**: Tailwind CSS 4
- **Type Checking**: TypeScript 5

## Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint

## License

MIT
