#!/bin/bash

echo "🧪 Testing Flowboard Authentication System"
echo "=========================================="

# Check if servers are running
echo "📡 Checking if servers are running..."

# Check frontend
if curl -s http://localhost:5174 > /dev/null; then
    echo "✅ Frontend is running at http://localhost:5174"
else
    echo "❌ Frontend is not running"
fi

# Check backend
if curl -s http://localhost:3000/api > /dev/null; then
    echo "✅ Backend is running at http://localhost:3000"
else
    echo "❌ Backend is not running"
fi

# Test API endpoints
echo ""
echo "🔍 Testing API endpoints..."

# Test registration endpoint
echo "Testing registration endpoint..."
REGISTER_RESPONSE=$(curl -s -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "username": "testuser",
    "password": "password123"
  }')

if echo "$REGISTER_RESPONSE" | grep -q "already exists"; then
    echo "✅ Registration endpoint working (user already exists)"
elif echo "$REGISTER_RESPONSE" | grep -q "user"; then
    echo "✅ Registration endpoint working (user created)"
else
    echo "❌ Registration endpoint failed"
fi

# Test login endpoint
echo "Testing login endpoint..."
LOGIN_RESPONSE=$(curl -s -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }')

if echo "$LOGIN_RESPONSE" | grep -q "token"; then
    echo "✅ Login endpoint working"
    # Extract token for further testing
    TOKEN=$(echo "$LOGIN_RESPONSE" | grep -o '"token":"[^"]*"' | cut -d'"' -f4)
    echo "🔑 Token received: ${TOKEN:0:20}..."
else
    echo "❌ Login endpoint failed"
fi

# Test protected endpoint
if [ ! -z "$TOKEN" ]; then
    echo "Testing protected endpoint..."
    ME_RESPONSE=$(curl -s -X GET http://localhost:3000/api/auth/me \
      -H "Authorization: Bearer $TOKEN")
    
    if echo "$ME_RESPONSE" | grep -q "email"; then
        echo "✅ Protected endpoint working"
    else
        echo "❌ Protected endpoint failed"
    fi
fi

echo ""
echo "🎉 Testing completed!"
echo ""
echo "📋 Manual Testing Steps:"
echo "1. Visit http://localhost:5174"
echo "2. Click 'Sign In' and use test@example.com / password123"
echo "3. Verify you're redirected to dashboard"
echo "4. Test logout functionality"
echo ""
echo "📚 API Documentation: http://localhost:3000/api"
