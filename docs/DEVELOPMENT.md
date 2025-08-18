# Development Guide

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm 8+ (`npm install -g pnpm`)
- Docker & Docker Compose
- PostgreSQL (or use Docker)

### Setup

1. **Clone and install dependencies**
   ```bash
   git clone <repository-url>
   cd flowboard
   pnpm install
   ```

2. **Environment setup**
   ```bash
   cp env.example .env
   # Edit .env with your configuration (optional for development)
   ```

3. **Start infrastructure**
   ```bash
   pnpm run docker:up
   ```

4. **Database setup**
   ```bash
   pnpm run db:migrate
   ```

5. **Start development servers**
   ```bash
   pnpm dev
   ```

## Project Structure

```
flowboard/
├── apps/
│   ├── web/                 # React frontend
│   │   ├── src/
│   │   │   ├── components/  # React components
│   │   │   ├── hooks/       # Custom React hooks
│   │   │   ├── lib/         # Utilities and configurations
│   │   │   ├── stores/      # Zustand stores
│   │   │   ├── types/       # TypeScript types
│   │   │   └── utils/       # Helper functions
│   │   └── public/          # Static assets
│   └── backend/             # NestJS backend
│       ├── src/
│       │   ├── modules/     # Feature modules
│       │   ├── common/      # Shared utilities
│       │   ├── config/      # Configuration files
│       │   └── main.ts      # Application entry point
│       └── prisma/          # Database schema and migrations
├── packages/
│   ├── ui/                  # Shared UI components
│   ├── types/               # Shared TypeScript types
│   └── utils/               # Shared utilities
└── docs/                    # Documentation
```

## Development Workflow

### Backend Development

1. **Create a new module**
   ```bash
   cd apps/backend
   nest generate module users
   nest generate controller users
   nest generate service users
   ```

2. **Database changes**
   ```bash
   # Edit prisma/schema.prisma
   pnpm run db:migrate
   pnpm run db:generate
   ```

3. **Testing**
   ```bash
   pnpm test
   pnpm run test:e2e
   ```

### Frontend Development

1. **Create a new component**
   ```bash
   cd apps/web
   # Create component in src/components/
   ```

2. **Add to UI library**
   ```bash
   cd packages/ui
   # Add component and export from index.ts
   pnpm run build
   ```

3. **Testing**
   ```bash
   pnpm test
   pnpm run type-check
   ```

## Code Style

### TypeScript
- Use strict mode
- Prefer interfaces over types
- Use proper typing for all functions and variables

### React
- Use functional components with hooks
- Prefer composition over inheritance
- Use proper prop typing

### NestJS
- Follow module-based architecture
- Use DTOs for data validation
- Implement proper error handling

## Git Workflow

1. **Create feature branch**
   ```bash
   git checkout -b feature/your-feature
   ```

2. **Make changes and commit**
   ```bash
   git add .
   git commit -m "feat: add your feature"
   ```

3. **Push and create PR**
   ```bash
   git push origin feature/your-feature
   ```

## Deployment

### Local Development
```bash
pnpm dev
```

### Production Build
```bash
pnpm build
docker-compose -f docker-compose.prod.yml up -d
```

## Troubleshooting

### Common Issues

1. **Database connection failed**
   - Check if PostgreSQL is running
   - Verify DATABASE_URL in .env
   - Run `pnpm run db:migrate`

2. **Frontend build errors**
   - Clear node_modules and reinstall: `pnpm install`
   - Check TypeScript errors
   - Verify all dependencies are installed

3. **Socket.IO connection issues**
   - Check CORS configuration
   - Verify proxy settings in vite.config.ts
   - Check backend Socket.IO setup

4. **pnpm workspace issues**
   - Run `pnpm install` to ensure all workspace dependencies are linked
   - Check if all packages have correct names in package.json
   - Verify pnpm-workspace.yaml configuration
