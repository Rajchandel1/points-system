#!/bin/bash

# Points Rewards App - Build Script
# This script handles building the React Native app for different environments

set -e

echo "🚀 Points Rewards App - Build Script"
echo "=================================="

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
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

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    print_error "Node.js is not installed. Please install Node.js 16+ to continue."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    print_error "npm is not installed. Please install npm to continue."
    exit 1
fi

# Get build type from arguments
BUILD_TYPE=${1:-development}
ENVIRONMENT=${2:-staging}

print_status "Build Type: $BUILD_TYPE"
print_status "Environment: $ENVIRONMENT"

# Install dependencies
print_status "Installing dependencies..."
npm install

# Clean previous builds
print_status "Cleaning previous builds..."
if [ -d "node_modules" ]; then
    npm run clean 2>/dev/null || true
fi

# Run linting
print_status "Running linting..."
npm run lint

# Run tests if they exist
if npm run test --silent 2>/dev/null; then
    print_status "Running tests..."
    npm run test
else
    print_warning "No tests found, skipping test execution"
fi

# Build for specific platform
case "$BUILD_TYPE" in
    "android")
        print_status "Building Android APK..."
        if command -v gradle &> /dev/null; then
            cd android
            ./gradlew clean
            ./gradlew assembleRelease
            cd ..
            print_success "Android APK built successfully!"
        else
            print_error "Android build tools not found. Please install Android Studio and required build tools."
            exit 1
        fi
        ;;
    "ios")
        print_status "Building iOS app..."
        if command -v xcodebuild &> /dev/null; then
            cd ios
            xcodebuild clean build \
                -workspace PointsSystemApp.xcworkspace \
                -scheme PointsSystemApp \
                -configuration Release \
                -destination generic/platform=iOS \
                -archivePath PointsSystemApp.xcarchive \
                archive
            cd ..
            print_success "iOS build completed successfully!"
        else
            print_error "iOS build tools not found. Please install Xcode."
            exit 1
        fi
        ;;
    "development")
        print_status "Building for development..."
        npm run build:dev || npm run build
        print_success "Development build completed!"
        ;;
    "production")
        print_status "Building for production..."
        npm run build:prod || npm run build
        print_success "Production build completed!"
        ;;
    *)
        print_error "Unknown build type: $BUILD_TYPE"
        print_status "Available build types: development, android, ios, production"
        exit 1
        ;;
esac

# Bundle assets for production
if [ "$BUILD_TYPE" = "production" ]; then
    print_status "Bundling assets for production..."
    npx react-native bundle \
        --platform android \
        --dev false \
        --entry-file index.js \
        --bundle-output android/app/src/main/assets/index.android.bundle \
        --assets-dest android/app/src/main/res/

    print_success "Assets bundled successfully!"
fi

# Generate build info
BUILD_DATE=$(date -u +"%Y-%m-%dT%H:%M:%SZ")
GIT_COMMIT=$(git rev-parse --short HEAD 2>/dev/null || echo "unknown")

echo "{
  \"buildDate\": \"$BUILD_DATE\",
  \"gitCommit\": \"$GIT_COMMIT\",
  \"environment\": \"$ENVIRONMENT\",
  \"version\": \"$(node -p "require('./package.json').version")\"
}" > build-info.json

print_success "Build completed successfully!"
print_status "Build info saved to build-info.json"

# Instructions
echo ""
print_status "Next steps:"
case "$BUILD_TYPE" in
    "android")
        echo "  - Install APK on device: adb install android/app/build/outputs/apk/release/app-release.apk"
        echo "  - Or use 'npm run android' to run in development mode"
        ;;
    "ios")
        echo "  - Open ios/PointsSystemApp.xcworkspace in Xcode"
        echo "  - Or use 'npm run ios' to run in development mode"
        ;;
    "development"|"production")
        echo "  - Use 'npm run android' or 'npm run ios' to run the app"
        echo "  - For production deployment, follow platform-specific guidelines"
        ;;
esac

print_success "Build script completed!"
