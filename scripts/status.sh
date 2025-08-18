#!/bin/bash

# Flowboard 项目状态检查脚本
echo "🔍 检查 Flowboard 项目状态..."
echo ""

# 检查Docker容器状态
echo "🐳 Docker 容器状态："
docker-compose ps
echo ""

# 检查端口占用
echo "🔌 端口占用状态："
echo "端口 3000 (前端): $(lsof -i :3000 2>/dev/null | wc -l) 个进程"
echo "端口 3001 (后端): $(lsof -i :3001 2>/dev/null | wc -l) 个进程"
echo "端口 5432 (数据库): $(lsof -i :5432 2>/dev/null | wc -l) 个进程"
echo "端口 6379 (Redis): $(lsof -i :6379 2>/dev/null | wc -l) 个进程"
echo ""

# 检查服务可访问性
echo "🌐 服务可访问性："
if curl -s http://localhost:3000 > /dev/null 2>&1; then
    echo "✅ 前端服务 (http://localhost:3000) - 运行中"
else
    echo "❌ 前端服务 (http://localhost:3000) - 未运行"
fi

if curl -s http://localhost:3001 > /dev/null 2>&1; then
    echo "✅ 后端服务 (http://localhost:3001) - 运行中"
else
    echo "❌ 后端服务 (http://localhost:3001) - 未运行"
fi

if docker exec flowboard-postgres pg_isready -U flowboard > /dev/null 2>&1; then
    echo "✅ 数据库服务 (localhost:5432) - 运行中"
else
    echo "❌ 数据库服务 (localhost:5432) - 未运行"
fi

if docker exec flowboard-redis redis-cli ping > /dev/null 2>&1; then
    echo "✅ Redis服务 (localhost:6379) - 运行中"
else
    echo "❌ Redis服务 (localhost:6379) - 未运行"
fi
echo ""

# 检查项目文件
echo "📁 项目文件状态："
if [ -d "frontend" ]; then
    echo "✅ 前端目录存在"
    if [ -f "frontend/package.json" ]; then
        echo "✅ 前端 package.json 存在"
    else
        echo "❌ 前端 package.json 缺失"
    fi
else
    echo "❌ 前端目录缺失"
fi

if [ -d "backend" ]; then
    echo "✅ 后端目录存在"
    if [ -f "backend/package.json" ]; then
        echo "✅ 后端 package.json 存在"
    else
        echo "❌ 后端 package.json 缺失"
    fi
    if [ -f "backend/prisma/schema.prisma" ]; then
        echo "✅ Prisma schema 存在"
    else
        echo "❌ Prisma schema 缺失"
    fi
else
    echo "❌ 后端目录缺失"
fi

if [ -f "docker-compose.yml" ]; then
    echo "✅ Docker Compose 配置存在"
else
    echo "❌ Docker Compose 配置缺失"
fi
echo ""

echo "📋 快速命令："
echo "- 启动开发环境: ./scripts/dev.sh"
echo "- 停止所有服务: docker-compose down"
echo "- 查看日志: docker-compose logs -f"
echo "- 重启服务: docker-compose restart"
