#!/bin/sh
# Health check script for Docker containers

set -e

check_service() {
    local url=$1
    local name=$2
    if curl -sf "$url" > /dev/null 2>&1; then
        echo "✓ $name is healthy"
    else
        echo "✗ $name is unreachable"
        return 1
    fi
}

echo "=== Medical Claim AI — Health Check ==="
check_service "http://localhost:3000" "Frontend"
check_service "http://localhost:4000/health" "Backend"
check_service "http://localhost:8000/health" "AI Service"
echo "======================================="
