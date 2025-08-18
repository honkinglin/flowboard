# 🧱 Flowboard

A modern, collaborative kanban board application built with Next.js, NestJS, and real-time collaboration features.

## 🚀 Features

- **Real-time Collaboration**: Multiple users can work on the same board simultaneously
- **Drag & Drop Interface**: Intuitive card management with smooth animations
- **Modern UI**: Built with shadcn/ui and TailwindCSS
- **Type Safety**: Full TypeScript support across frontend and backend
- **Real-time Updates**: WebSocket-based live updates
- **Responsive Design**: Works seamlessly on desktop and mobile

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **State Management**: Zustand
- **UI Components**: shadcn/ui + TailwindCSS
- **Drag & Drop**: @dnd-kit
- **Real-time**: Socket.IO Client
- **Deployment**: Vercel

### Backend
- **Framework**: NestJS
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Real-time**: Socket.IO Gateway
- **Authentication**: JWT + PassportJS
- **Deployment**: Railway/Fly.io

## 📁 Project Structure

```
flowboard/
├── frontend/          # Next.js application
├── backend/           # NestJS application
├── shared/            # Shared types and utilities
├── docker-compose.yml # Local development setup
└── README.md
```

## 🚦 Development Roadmap

### Phase 1: Foundation & User System (MVP)
- [ ] User authentication (register/login)
- [ ] Project and board creation
- [ ] Basic CRUD operations for cards
- [ ] RESTful API endpoints

### Phase 2: Real-time Collaboration
- [ ] Drag & drop functionality
- [ ] WebSocket integration
- [ ] Real-time updates
- [ ] User presence indicators

### Phase 3: UI/UX Enhancement
- [ ] Modern UI components
- [ ] Card detail modals
- [ ] Project navigation
- [ ] Error handling & notifications

### Phase 4: Advanced Features
- [ ] Card labels and comments
- [ ] File attachments
- [ ] Project activity logs
- [ ] Testing coverage

## 🏃‍♂️ Quick Start

### Prerequisites
- Node.js 18+
- Docker & Docker Compose
- PostgreSQL

### Local Development

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd flowboard
   ```

2. **Start the development environment**
   ```bash
   docker-compose up -d
   ```

3. **Install dependencies**
   ```bash
   # Frontend
   cd frontend && npm install
   
   # Backend
   cd backend && npm install
   ```

4. **Run the applications**
   ```bash
   # Frontend (http://localhost:3000)
   cd frontend && npm run dev
   
   # Backend (http://localhost:3001)
   cd backend && npm run start:dev
   ```

## 📝 Environment Variables

### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_SOCKET_URL=http://localhost:3001
```

### Backend (.env)
```env
DATABASE_URL="postgresql://user:password@localhost:5432/flowboard"
JWT_SECRET="your-jwt-secret"
PORT=3001
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
