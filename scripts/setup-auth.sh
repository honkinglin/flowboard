#!/bin/bash

echo "🚀 Setting up Flowboard Authentication System"
echo "=============================================="

# Check if pnpm is installed
if ! command -v pnpm &> /dev/null; then
    echo "❌ pnpm is not installed. Please install pnpm first:"
    echo "   npm install -g pnpm"
    exit 1
fi

# Check if Docker is running
if ! docker info &> /dev/null; then
    echo "❌ Docker is not running. Please start Docker first."
    exit 1
fi

echo "📦 Installing dependencies..."
pnpm install

echo "🐳 Starting database..."
pnpm run docker:up

echo "⏳ Waiting for database to be ready..."
sleep 5

echo "🗄️ Running database migrations..."
pnpm run db:migrate

echo "🌱 Seeding database with test data..."
pnpm run db:seed

echo "🔧 Setting up environment variables..."
if [ ! -f .env ]; then
    cp env.example .env
    echo "✅ Created .env file from template"
else
    echo "✅ .env file already exists"
fi

echo ""
echo "🎉 Setup complete! You can now start the development servers:"
echo ""
echo "   pnpm dev"
echo ""
echo "📋 Test Credentials:"
echo "   Email: test@example.com"
echo "   Password: password123"
echo ""
echo "🌐 Application URLs:"
echo "   Frontend: http://localhost:5173"
echo "   Backend API: http://localhost:3000"
echo "   API Documentation: http://localhost:3000/api"
echo ""
echo "📚 For more information, see docs/AUTHENTICATION.md"
