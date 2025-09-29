# Points Rewards App

A comprehensive React Native mobile application for a multi-role points and rewards system. Built with TypeScript, Redux, and React Navigation.

## 🚀 Features

### **Multi-Role Architecture**
- **👤 Customer Dashboard**: QR codes, points wallet, referrals, transaction history
- **🏪 Branch Owner Dashboard**: QR scanner, smart redemptions (50% bill limit), sales reports
- **👑 Super Admin Dashboard**: Branch/user management, analytics, system controls

### **Core Functionality**
- ✅ **Smart Redemption System**: Enforces 50% maximum bill value redemption
- ✅ **QR Code Integration**: Generate and scan QR codes for customer identification
- ✅ **Real-time Processing**: Live transaction processing and balance updates
- ✅ **Referral Program**: Share referral codes and earn bonus points
- ✅ **Comprehensive Analytics**: Track points, users, and branch performance

### **Technical Excellence**
- ✅ **Error Boundaries**: Graceful error handling with retry functionality
- ✅ **Notification System**: Cross-platform notifications and alerts
- ✅ **Build & Deploy Scripts**: Automated build and deployment pipeline
- ✅ **TypeScript**: Full type safety throughout the application
- ✅ **Responsive Design**: Optimized for various screen sizes

## 📱 Screenshots

### Customer Features
- **Dashboard**: Points balance, QR code display, recent transactions
- **Profile Management**: Editable user information and settings
- **Referral System**: Share codes and track referrals
- **Transaction History**: Complete points history with filtering

### Branch Owner Features
- **QR Scanner**: Scan customer QR codes for points processing
- **Smart Redemptions**: Process redemptions with 50% bill limit enforcement
- **Sales Dashboard**: Real-time sales and performance metrics
- **Customer Insights**: Track customer behavior and visit patterns

### Admin Features
- **Branch Management**: Add, edit, and monitor branch locations
- **User Management**: Manage all customer and branch owner accounts
- **Analytics Dashboard**: System-wide metrics and business intelligence
- **Report Generation**: Export detailed reports in multiple formats

## 🛠️ Installation

### Prerequisites
- Node.js 16+
- React Native development environment
- Android Studio (for Android builds)
- Xcode (for iOS builds)

### Setup
```bash
# Clone the repository
git clone <repository-url>
cd points-rewards-app

# Install dependencies
npm install

# Install iOS dependencies (if building for iOS)
cd ios && pod install && cd ..

# Start the development server
npm start

# Run on Android
npm run android

# Run on iOS
npm run ios
```

## 🔧 Build & Deployment

### Development Build
```bash
npm run build:dev
```

### Production Build
```bash
# Android
npm run build:android

# iOS
npm run build:ios

# Generic production build
npm run build:prod
```

### Deployment
```bash
# Deploy to staging
npm run deploy:staging

# Deploy to production
npm run deploy:prod
```

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   └── ErrorBoundary.tsx
├── contexts/           # React contexts
│   └── AuthContext.tsx
├── navigation/         # Navigation configuration
│   ├── AppNavigator.tsx
│   ├── AuthNavigator.tsx
│   ├── CustomerNavigator.tsx
│   ├── BranchOwnerNavigator.tsx
│   └── SuperAdminNavigator.tsx
├── screens/           # Screen components
│   ├── auth/         # Authentication screens
│   ├── customer/     # Customer-specific screens
│   ├── branch/       # Branch owner screens
│   └── admin/        # Admin screens
├── store/            # Redux store configuration
│   ├── slices/       # Redux slices
│   └── index.ts
├── theme/           # App theme configuration
├── types/           # TypeScript type definitions
└── utils/           # Utility functions
    └── notifications.ts

scripts/
├── build.sh         # Build automation script
└── deploy.sh        # Deployment automation script
```

## 🔐 Authentication

### Test Credentials
- **Customer**: `customer@test.com` / `password`
- **Branch Owner**: `branch@test.com` / `password`
- **Super Admin**: `admin@test.com` / `password`

### Features
- Role-based access control
- Secure session management with AsyncStorage
- Password reset functionality
- Automatic role-based redirection

## 🎯 Key Features Deep Dive

### Smart Redemption System
- Enforces maximum 50% bill value redemption
- Real-time validation and calculation
- Quick percentage selection buttons (10%, 25%, 50%)
- Comprehensive redemption history tracking

### QR Code Integration
- **Generation**: Customer QR codes with encrypted data
- **Scanning**: Branch owner QR scanner with real-time processing
- **Validation**: Secure QR code verification and processing
- **Simulation**: Test mode for development and debugging

### Points Management
- Real-time balance updates
- Transaction history with filtering
- Points earning and redemption tracking
- Referral bonus system

### Analytics & Reporting
- Daily active users tracking
- Points issued vs redeemed analytics
- Branch-wise performance comparison
- Customer behavior insights
- Export functionality for all reports

## 🔧 Development

### Available Scripts
```bash
# Development
npm start              # Start Metro bundler
npm run android        # Run on Android
npm run ios           # Run on iOS

# Building
npm run build         # Generic build
npm run build:android # Android build
npm run build:ios     # iOS build
npm run build:dev     # Development build
npm run build:prod    # Production build

# Deployment
npm run deploy        # Generic deployment
npm run deploy:dev    # Deploy to development
npm run deploy:staging # Deploy to staging
npm run deploy:prod   # Deploy to production

# Code Quality
npm run lint          # Run ESLint
npm run type-check    # TypeScript type checking
npm run format        # Format code with Prettier
npm run test          # Run tests

# Maintenance
npm run clean         # Clean build artifacts
```

### Development Guidelines
1. **TypeScript**: All new code must be typed
2. **Error Handling**: Use error boundaries for graceful failures
3. **Notifications**: Use the notification service for user feedback
4. **State Management**: Use Redux for global state
5. **Navigation**: Follow the established navigation patterns

## 🚀 Deployment

### Environment Configuration
Create environment-specific configuration files:
- `config/development.json`
- `config/staging.json`
- `config/production.json`

### Build Process
1. **Pre-build**: Linting, type checking, testing
2. **Build**: Platform-specific compilation
3. **Post-build**: Asset optimization and bundling
4. **Deploy**: Environment-specific deployment

### Production Checklist
- [ ] Code is tested and linted
- [ ] Build completes successfully
- [ ] All environment variables are set
- [ ] Analytics tracking is enabled
- [ ] Error reporting is configured
- [ ] App store listings are updated

## 📊 Performance

### Optimization Features
- Error boundaries for crash prevention
- Efficient state management with Redux
- Optimized bundle size with tree shaking
- Lazy loading for improved startup time
- Memory leak prevention

### Monitoring
- Error tracking and reporting
- Performance metrics collection
- User behavior analytics
- Crash reporting and analysis

## 🔒 Security

### Implemented Measures
- Secure session management
- Input validation and sanitization
- Error boundary protection
- TypeScript type safety
- Secure storage practices

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Run linting and type checking
6. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

---

**Built with ❤️ using React Native, TypeScript, and Redux**
