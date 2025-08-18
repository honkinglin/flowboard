# 🚀 Flowboard

A modern, real-time collaborative kanban board application built with React, NestJS, and TypeScript, optimized for desktop use.

## ✨ Features

- 🎯 **Real-time Collaboration** - Instant updates across all users
- 🎨 **Modern UI** - Built with shadcn/ui and Tailwind CSS
- 🔄 **Drag & Drop** - Smooth card and list reordering
- 🔐 **Authentication** - JWT-based auth with role-based permissions
- 🖥️ **Desktop-First Design** - Optimized for desktop experience
- 🔌 **Plugin System** - Extensible architecture for custom features
- 🐳 **Docker Ready** - Easy deployment with Docker Compose
- 📊 **Real-time Notifications** - WebSocket-powered live updates

## 🛠️ Tech Stack

### Frontend
- **React 18** + **Vite** - Fast development and building
- **TypeScript** - Type safety across the stack
- **shadcn/ui** + **Radix UI** - Modern, accessible components
- **Tailwind CSS** - Utility-first styling for desktop
- **Zustand** - Lightweight state management
- **React Query** - Server state management
- **Socket.IO Client** - Real-time communication
- **@dnd-kit** - Modern drag and drop
- **React Hook Form** + **Zod** - Form handling and validation

### Backend
- **NestJS** - Enterprise-grade Node.js framework
- **Prisma** + **PostgreSQL** - Type-safe database operations
- **Socket.IO** - Real-time bidirectional communication
- **JWT** + **Passport** - Authentication and authorization
- **Multer** - File upload handling
- **Swagger** - API documentation

### DevOps
- **Docker** + **Docker Compose** - Containerized deployment
- **GitHub Actions** - CI/CD pipeline
- **PostgreSQL** - Primary database
- **Redis** - Caching and session storage

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- pnpm 8+ (`npm install -g pnpm`)
- Docker & Docker Compose
- PostgreSQL (or use Docker)

### Development Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/flowboard.git
   cd flowboard
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env
   # Edit .env with your configuration (optional for development)
   ```

4. **Start the database**
   ```bash
   pnpm run docker:up
   ```

5. **Run database migrations**
   ```bash
   pnpm run db:migrate
   ```

6. **Start development servers**
   ```bash
   pnpm dev
   ```

The application will be available at:
- Frontend: http://localhost:5173 (or 5174 if 5173 is in use)
- Backend API: http://localhost:3000
- API Documentation: http://localhost:3000/api

### Production Deployment

```bash
# Build all applications
pnpm build

# Start with Docker Compose
docker-compose -f docker-compose.prod.yml up -d
```

## 📁 Project Structure

```
flowboard/
├── apps/
│   ├── web/                 # React frontend (desktop-optimized)
│   └── backend/             # NestJS backend
├── packages/
│   ├── ui/                  # Shared UI components
│   ├── types/               # Shared TypeScript types
│   └── utils/               # Shared utilities
├── prisma/                  # Database schema and migrations
├── docker/                  # Docker configuration
└── docs/                    # Documentation
```

## 🎯 Roadmap

### Phase 1: MVP (2-3 weeks)
- [x] Project setup and basic structure
- [x] User authentication system
- [ ] Basic kanban board CRUD
- [ ] Drag and drop functionality
- [ ] Real-time collaboration
- [ ] Basic UI components

### Phase 2: Collaboration Features (3-4 weeks)
- [ ] Member invitation system
- [ ] Role-based permissions
- [ ] Card enhancements (labels, checklists, comments)
- [ ] File upload support
- [ ] Notification system
- [ ] Activity logging

### Phase 3: Enterprise Features (4-6 weeks)
- [ ] Plugin system architecture
- [ ] Multi-tenant support
- [ ] Advanced analytics
- [ ] API documentation
- [ ] Performance optimization
- [ ] Desktop application (Electron)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
