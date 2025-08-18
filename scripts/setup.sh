#!/bin/bash

# Flowboard 项目初始化脚本
echo "🚀 开始初始化 Flowboard 项目..."

# 检查必要的工具
check_requirements() {
    echo "📋 检查系统要求..."
    
    if ! command -v node &> /dev/null; then
        echo "❌ Node.js 未安装，请先安装 Node.js 18+"
        exit 1
    fi
    
    if ! command -v docker &> /dev/null; then
        echo "❌ Docker 未安装，请先安装 Docker"
        exit 1
    fi
    
    if ! command -v docker-compose &> /dev/null; then
        echo "❌ Docker Compose 未安装，请先安装 Docker Compose"
        exit 1
    fi
    
    echo "✅ 系统要求检查通过"
}

# 创建目录结构
create_directories() {
    echo "📁 创建项目目录结构..."
    
    mkdir -p frontend/src/{components,hooks,lib,store,types,utils}
    mkdir -p frontend/src/app/{auth,board,project}
    mkdir -p frontend/public
    
    mkdir -p backend/src/{auth,board,card,comment,list,project,user}
    mkdir -p backend/src/{common,config,guards,interceptors,middleware}
    mkdir -p backend/prisma
    
    mkdir -p shared/types
    
    echo "✅ 目录结构创建完成"
}

# 安装前端依赖
setup_frontend() {
    echo "📦 设置前端项目..."
    cd frontend
    
    # 初始化 Next.js 项目
    npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --yes
    
    # 安装额外依赖
    npm install zustand @dnd-kit/core @dnd-kit/sortable @dnd-kit/utilities socket.io-client axios
    npm install class-variance-authority clsx tailwind-merge lucide-react
    npm install @radix-ui/react-dialog @radix-ui/react-dropdown-menu @radix-ui/react-tooltip
    npm install @radix-ui/react-toast @radix-ui/react-avatar @radix-ui/react-button
    npm install @radix-ui/react-input @radix-ui/react-label @radix-ui/react-select
    npm install @radix-ui/react-tabs react-hook-form @hookform/resolvers zod
    npm install date-fns react-markdown remark-gfm
    
    cd ..
    echo "✅ 前端项目设置完成"
}

# 安装后端依赖
setup_backend() {
    echo "📦 设置后端项目..."
    cd backend
    
    # 初始化 NestJS 项目
    npx @nestjs/cli new . --package-manager npm --skip-git --yes
    
    # 安装额外依赖
    npm install @nestjs/platform-socket.io @nestjs/websockets @nestjs/passport @nestjs/jwt
    npm install @nestjs/config @nestjs/swagger @prisma/client
    npm install passport passport-jwt passport-local bcryptjs
    npm install class-validator class-transformer socket.io redis
    
    # 安装开发依赖
    npm install -D prisma @types/passport-jwt @types/passport-local @types/bcryptjs
    
    cd ..
    echo "✅ 后端项目设置完成"
}

# 配置环境变量
setup_env() {
    echo "🔧 配置环境变量..."
    
    # 前端环境变量
    cat > frontend/.env.local << EOF
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_SOCKET_URL=http://localhost:3001
EOF

    # 后端环境变量
    cat > backend/.env << EOF
DATABASE_URL="postgresql://flowboard:flowboard123@localhost:5432/flowboard"
REDIS_URL="redis://localhost:6379"
JWT_SECRET="your-super-secret-jwt-key-change-in-production"
PORT=3001
NODE_ENV=development
EOF

    echo "✅ 环境变量配置完成"
}

# 启动开发环境
start_dev_environment() {
    echo "🐳 启动开发环境..."
    
    # 启动数据库和Redis
    docker-compose up -d postgres redis
    
    echo "⏳ 等待数据库启动..."
    sleep 10
    
    # 生成Prisma客户端
    cd backend
    npx prisma generate
    npx prisma migrate dev --name init
    
    cd ..
    
    echo "✅ 开发环境启动完成"
    echo ""
    echo "🎉 Flowboard 项目初始化完成！"
    echo ""
    echo "📋 下一步操作："
    echo "1. 启动后端: cd backend && npm run start:dev"
    echo "2. 启动前端: cd frontend && npm run dev"
    echo "3. 访问应用: http://localhost:3000"
    echo ""
    echo "📚 相关文档："
    echo "- 技术分析: TECHNICAL_ANALYSIS.md"
    echo "- 项目说明: README.md"
}

# 主函数
main() {
    check_requirements
    create_directories
    setup_frontend
    setup_backend
    setup_env
    start_dev_environment
}

# 执行主函数
main
