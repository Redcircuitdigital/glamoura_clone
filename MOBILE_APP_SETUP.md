# 🚀 Glamour Mobile App - Quick Start Guide

## Overview

This workspace contains two applications:

1. **Root**: Original React web application (Vite + React)
2. **glamour-clone/**: Native Expo React Native mobile application

Both applications are **completely separate** and share the same backend API.

---

## 📱 Mobile App Setup (5 minutes)

### Step 1: Prerequisites

```bash
# Ensure you have Node 18+ and npm installed
node --version  # Should be v18 or higher
npm --version

# Install Expo CLI globally (optional but recommended)
npm install -g expo-cli
```

### Step 2: Install Dependencies

```bash
cd glamour-clone
npm install
npx expo install --fix
```

### Step 3: Configure Environment

```bash
cp .env.example .env
```

Edit `.env` with your configuration:
```env
EXPO_PUBLIC_API_BASE_URL=http://localhost:5000
EXPO_PUBLIC_PAYSTACK_PUBLIC_KEY=pk_test_xxxxx
EXPO_PUBLIC_SUCCESS_REDIRECT_URL=/dashboard
EXPO_PUBLIC_WHATSAPP_PROOF_LINK=https://wa.me/2349021158916
```

### Step 4: Start Development Server

In one terminal, start the backend (if running locally):
```bash
# From root directory
npm run server
```

In another terminal, start the Expo dev server:
```bash
cd glamour-clone
npm start
```

### Step 5: Run on Device/Emulator

Choose your platform:

**iOS Simulator:**
```bash
npm run ios
# Or press 'i' in the dev server
```

**Android Emulator:**
```bash
npm run android
# Or press 'a' in the dev server
```

**Web Preview:**
```bash
npm start -- --web
# Or press 'w' in the dev server
```

---

## 🛠 Development Commands

```bash
cd glamour-clone

# Start development server
npm start

# Run on specific platform
npm run ios              # iOS simulator
npm run android          # Android emulator
npm start -- --web      # Web preview

# Build for production
eas build --platform ios
eas build --platform android

# Publish updates
eas update

# Lint code
npm run lint
```

---

## 📋 Project Structure

```
glamour-clone/
├── app/                # Expo Router pages
├── screens/            # Screen components
├── components/         # Reusable components
├── services/           # Business logic
├── hooks/              # Custom hooks
├── context/            # Global state
├── utils/              # Utilities
├── constants/          # Static data
├── theme/              # Design tokens
├── config/             # Configuration
└── README.md          # Full documentation
```

---

## 🧪 Testing the App

### Test Account (Local Development)

```
Name: Test User
Email: test@example.com
Password: password123
Username: @testuser
```

### Test Payment Flow

1. Tap "Activate Account" on dashboard
2. View generated bank transfer details
3. The app will simulate payment verification

### Test Notifications

1. Go to Settings
2. Enable notifications
3. Grant permissions when prompted

---

## 🐛 Troubleshooting

### Blank white screen?

```bash
npm start -- --clear
npm install
npx expo install --fix
```

### Can't connect to API?

1. Check `.env` has correct API_BASE_URL
2. For physical devices, use your computer's LAN IP
3. Verify backend is running
4. Check network connectivity

### Payment not verifying?

1. Check Paystack key is in `.env`
2. Backend API must be accessible
3. Network must be connected
4. Check browser console for errors

---

## 📚 Full Documentation

For complete documentation, see:
- [glamour-clone/README.md](glamour-clone/README.md) - Full app docs
- [PROJECT_COMPLETION_SUMMARY.md](PROJECT_COMPLETION_SUMMARY.md) - Project overview

---

## ✨ Features

✅ Native Android & iOS app
✅ User registration & login
✅ Dashboard with balance cards
✅ Paystack payment integration
✅ Course learning system
✅ Notifications & reminders
✅ User profile management
✅ Dark mode support
✅ Premium animations
✅ Referral system

---

## 🎨 Design Highlights

- Modern glassmorphism UI
- Smooth 60fps animations
- Responsive layouts
- Accessible components
- Premium color palette
- Dark mode support

---

## 🔐 Security

- Passwords hashed with SHA256
- Tokens stored securely
- No sensitive data exposed
- Environment variables protected
- HTTPS ready for production

---

## 📦 Tech Stack

- **Framework**: Expo / React Native
- **Styling**: NativeWind (Tailwind)
- **Navigation**: Expo Router
- **State**: React Query + Context
- **HTTP**: Axios
- **Storage**: AsyncStorage + Secure Store
- **Animations**: React Native Reanimated
- **Icons**: Lucide React Native

---

## 🚀 Next Steps

1. **Local Development**
   - Install dependencies
   - Configure `.env`
   - Run on simulator/emulator

2. **Testing**
   - Test all features
   - Verify payment flow
   - Check notifications

3. **Deployment**
   - Set up EAS account
   - Configure production environment
   - Build and submit to app stores

---

## 💡 Tips

- Use physical device for better testing
- Enable React Query DevTools for debugging
- Use Flipper for performance profiling
- Test dark mode extensively
- Test with slow networks (DevTools)

---

## 📞 Getting Help

1. Check the full README in `glamour-clone/README.md`
2. Review the project summary
3. Check component documentation
4. Review error messages carefully

---

## ✅ Verification Checklist

Before deploying, verify:

- [ ] App starts without errors
- [ ] Can create account
- [ ] Can login
- [ ] Dashboard displays correctly
- [ ] Payment flow works
- [ ] Notifications show up
- [ ] Dark mode toggles
- [ ] Logout works
- [ ] Navigation is smooth
- [ ] No console errors

---

**Happy coding! 🎉**

The Glamour mobile app is ready for development and deployment.

For questions, refer to the comprehensive documentation in `glamour-clone/README.md`.
