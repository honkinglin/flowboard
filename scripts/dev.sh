#!/bin/bash

# Flowboard 开发环境启动脚本
echo "🚀 启动 Flowboard 开发环境..."

# 检查Docker是否运行
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker 未运行，请先启动 Docker"
    exit 1
fi

# 启动数据库和Redis
echo "🐳 启动数据库和Redis..."
docker-compose up -d postgres redis

# 等待数据库启动
echo "⏳ 等待数据库启动..."
sleep 10

# 生成Prisma客户端并运行迁移
echo "🗄️ 设置数据库..."
cd backend
npx prisma generate
npx prisma migrate dev --name init
cd ..

# 启动后端
echo "🔧 启动后端服务..."
cd backend
npm run start:dev &
BACKEND_PID=$!
cd ..

# 等待后端启动
echo "⏳ 等待后端启动..."
sleep 5

# 启动前端
echo "🎨 启动前端服务..."
cd frontend
npm run dev &
FRONTEND_PID=$!
cd ..

echo ""
echo "🎉 Flowboard 开发环境启动完成！"
echo ""
echo "📋 服务地址："
echo "- 前端: http://localhost:3000"
echo "- 后端: http://localhost:3001"
echo "- 数据库: localhost:5432"
echo "- Redis: localhost:6379"
echo ""
echo "📚 相关文档："
echo "- 技术分析: TECHNICAL_ANALYSIS.md"
echo "- 项目说明: README.md"
echo ""
echo "🛑 停止服务: 按 Ctrl+C"

# 等待用户中断
trap "echo '🛑 正在停止服务...'; kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; docker-compose down; echo '✅ 服务已停止'; exit 0" INT

# 保持脚本运行
wait
