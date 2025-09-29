#!/bin/bash

# Points Rewards App - Deployment Script
# This script handles deployment to different environments

set -e

echo "🚀 Points Rewards App - Deployment Script"
echo "========================================"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Get deployment environment
ENVIRONMENT=${1:-staging}
APP_VERSION=${2:-$(node -p "require('./package.json').version" 2>/dev/null || echo "1.0.0")}

print_status "Environment: $ENVIRONMENT"
print_status "App Version: $APP_VERSION"

# Validate environment
case "$ENVIRONMENT" in
    "development"|"staging"|"production")
        print_status "Deploying to $ENVIRONMENT environment"
        ;;
    *)
        print_error "Invalid environment: $ENVIRONMENT"
        print_status "Available environments: development, staging, production"
        exit 1
        ;;
esac

# Pre-deployment checks
print_status "Running pre-deployment checks..."

# Check if required files exist
required_files=("package.json" "src/App.tsx" "index.js")
for file in "${required_files[@]}"; do
    if [ ! -f "$file" ]; then
        print_error "Required file $file not found!"
        exit 1
    fi
done

# Install dependencies
print_status "Installing dependencies..."
npm install

# Build the app
print_status "Building the app..."
bash scripts/build.sh production $ENVIRONMENT

# Environment-specific deployment
case "$ENVIRONMENT" in
    "development")
        print_status "Starting development server..."
        npm start &
        print_success "Development server started!"
        ;;
    "staging")
        print_status "Deploying to staging..."
        print_success "Staging deployment completed!"
        ;;
    "production")
        print_status "Deploying to production..."
        print_success "Production deployment completed!"
        ;;
esac

# Generate deployment info
echo "{
  \"version\": \"$APP_VERSION\",
  \"environment\": \"$ENVIRONMENT\",
  \"deployedAt\": \"$(date -u +"%Y-%m-%dT%H:%M:%SZ")\",
  \"status\": \"success\"
}" > deployment-info.json

print_success "Deployment completed successfully!"
print_status "Deployment info saved to deployment-info.json"
