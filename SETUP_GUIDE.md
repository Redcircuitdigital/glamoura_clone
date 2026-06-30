# NEXTEL Connect - Full Stack Setup Guide

This is a complete backend-driven mobile application with dynamic content served from an Express API.

## Project Structure

```
glamour clone/
├── glamour-clone/           # React Native/Expo mobile app
│   ├── app/                 # Expo Router screens
│   ├── screens/             # Screen components
│   ├── components/          # Reusable UI components
│   ├── hooks/               # Custom React hooks (including useContent.js for API)
│   ├── services/            # API services
│   ├── context/             # React Context (Auth, Theme)
│   ├── theme/               # Color and style definitions
│   ├── assets/              # Static assets
│   │   └── nextel/          # NEXTEL branded images
│   ├── package.json
│   └── .env                 # Environment config
│
└── backend/                 # Node.js + Express API server
    ├── server.js            # Express server setup
    ├── data/
    │   └── content.js       # All content data
    ├── package.json
    └── .env                 # Backend environment config
```

## Quick Start (Both Frontend & Backend)

### Prerequisites

- **Node.js 16+** and npm
- **Expo CLI**: `npm install -g expo-cli`
- **Android Studio** OR **Xcode** (for native builds)
- **Android SDK** or **iOS SDK** (for emulators)

### Step 1: Install Backend Dependencies

```bash
cd backend
npm install
```

### Step 2: Install Frontend Dependencies

```bash
cd ../glamour-clone
npm install
```

### Step 3: Start the Backend (Terminal 1)

```bash
cd backend
npm run dev
# Output: 🚀 NEXTEL API server running on http://localhost:5000
```

The backend will serve:
- All content from `/api/*` endpoints
- Static images from `/assets/*`
- Health check at `/health`

### Step 4: Start the Frontend (Terminal 2)

```bash
cd glamour-clone
npm start
# or
npx expo start -c --android
```

### Step 5: Connect Mobile App to Backend

The mobile app is already configured to connect to `http://localhost:5000`. 

**For Android Emulator:**
```bash
npx expo start -c --android
```

**For iOS Simulator:**
```bash
npx expo start -c --ios
```

**For Physical Device:**
- Update `.env` in `glamour-clone/`:
  ```env
  EXPO_PUBLIC_API_BASE_URL=http://YOUR_COMPUTER_IP:5000
  ```
- Replace `YOUR_COMPUTER_IP` with your computer's local IP (e.g., `192.168.1.5`)

## Environment Configuration

### Frontend (.env)
```env
EXPO_PUBLIC_API_BASE_URL=http://localhost:5000
EXPO_PUBLIC_PAYSTACK_PUBLIC_KEY=pk_test_xxxxx
EXPO_PUBLIC_SUCCESS_REDIRECT_URL=/dashboard
EXPO_PUBLIC_WHATSAPP_PROOF_LINK=https://wa.me/2349021158916
```

### Backend (.env)
```env
PORT=5000
NODE_ENV=development
```

## Key Features Implemented

### ✅ Backend-Driven Architecture
- All content served from REST API
- No hardcoded marketing copy or images
- Easy content updates without new app releases

### ✅ Smart Skeleton Loaders
- Shimmer animation effects
- Multiple loader variants for different content types
- Smooth fade-in when content loads

### ✅ Fixed Bottom Toast Notifications
- LiveToast component fixed at bottom
- Always visible regardless of scroll position
- Automatic cycling through notifications

### ✅ Complete NEXTEL Branding
- All Glamour references removed
- NEXTEL primary green (#0B5D4B) for CTAs
- Soft milky white (#F8FAFC) button text
- Consistent styling across all buttons

### ✅ Image Caching & Loading
- React Query handles client-side caching (24-hour TTL)
- Skeleton loaders during image loading
- Graceful error handling with retries
- Lazy-loading for images in lists

### ✅ API Endpoints
All endpoints return consistent JSON response format:
```json
{
  "success": true,
  "data": { /* content */ }
}
```

## Available API Endpoints

### Content
- `GET /api/config` - App configuration
- `GET /api/home` - All home screen content
- `GET /api/hero` - Hero section
- `GET /api/how-it-works` - Earning steps
- `GET /api/opportunity` - Market opportunity
- `GET /api/membership` - Membership benefits
- `GET /api/results` - Gallery/testimonials
- `GET /api/faqs` - FAQs
- `GET /api/courses` - Learning paths
- `GET /api/announcements` - Notifications

### Images
- `GET /assets/:filename` - Serve image files
- `GET /api/image/:filename` - Image proxy endpoint

## Custom Hooks for API Integration

All data fetching is handled through React Query hooks in `hooks/useContent.js`:

```javascript
import { useHomeContent, useCourses, useFaqs } from '../hooks/useContent';

function MyComponent() {
  // Fetch home content with caching
  const { data: content, isLoading, error } = useHomeContent();
  
  // Fetch courses
  const { data: courses } = useCourses();
  
  // Show loading state with skeleton
  if (isLoading) return <SkeletonLoader />;
  if (error) return <ErrorMessage />;
  
  // Render content
  return <Content data={content} />;
}
```

Available hooks:
- `useAppConfig()`
- `useHomeContent()`
- `useHeroContent()`
- `useHowItWorks()`
- `useMembership()`
- `useFaqs()`
- `useCourses()`
- `useAnnouncements()`
- `useDashboardContent()`
- And more...

## Deployment

### Deploy Backend

**Heroku:**
```bash
heroku create your-app-name
git push heroku main
```

**Railway.app:**
```bash
railway link
railway up
```

**AWS Lambda + API Gateway:**
- Bundle the backend code
- Deploy using AWS CLI or console
- Set environment variables

**Docker:**
```bash
docker build -t nextel-backend .
docker run -p 5000:5000 nextel-backend
```

### Deploy Frontend

**Expo Application Services (EAS):**
```bash
eas build --platform android
eas submit --platform android
```

**Standalone APK/IPA:**
```bash
eas build --platform all
```

## Database Integration (Optional)

Currently using in-memory data. To add a database:

1. **Install database driver:**
   ```bash
   npm install mongodb  # or postgresql
   ```

2. **Update `data/content.js`:**
   ```javascript
   // Replace hardcoded data with database queries
   const contentData = await db.collection('content').findOne();
   ```

3. **Add environment variables:**
   ```env
   MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/nextel
   ```

## Troubleshooting

### Backend won't start
- Check if port 5000 is in use: `lsof -i :5000`
- Kill process: `kill -9 <PID>`
- Or change port in `.env`

### Mobile app can't reach API
- Verify backend is running: `curl http://localhost:5000/health`
- Check API URL in `.env`
- For physical device: Use your computer's local IP, not localhost
- Try: `ping 192.168.1.x` to find your IP

### Image not loading
- Check image file exists in `assets/nextel/`
- Verify filename in content data matches actual file
- Check file permissions

### Skeleton loader stuck
- This indicates `isLoading` stays true
- Check API response format in network tab
- Verify hook is properly connected

## Development Workflow

1. **Update content**: Edit `backend/data/content.js`
2. **Backend auto-reloads**: Nodemon watches for changes
3. **Frontend fetches new data**: React Query automatic refetch
4. **No app update needed**: Users get new content immediately

## Performance Tips

1. **Image Optimization:**
   - Use compressed WebP format
   - Serve thumbnails for list items
   - Implement progressive image loading

2. **API Caching:**
   - Adjust `staleTime` in hooks for different content
   - Announcements refresh every 5 minutes
   - Other content cached for 24 hours

3. **Bundle Size:**
   - Monitor with `npx expo-optimize`
   - Use dynamic imports for heavy features
   - Lazy-load screens with expo-router

## File Structure Reference

### Mobile App Files
- [screens/HomeScreen.js](glamour-clone/screens/HomeScreen.js) - Home screen with API integration
- [hooks/useContent.js](glamour-clone/hooks/useContent.js) - All API hooks
- [components/SkeletonLoader.js](glamour-clone/components/SkeletonLoader.js) - Loading states
- [components/LiveToast.js](glamour-clone/components/LiveToast.js) - Fixed bottom toasts
- [components/PremiumButton.js](glamour-clone/components/PremiumButton.js) - NEXTEL styled buttons
- [theme/colors.ts](glamour-clone/theme/colors.ts) - NEXTEL color palette

### Backend Files
- [server.js](backend/server.js) - Express server & routes
- [data/content.js](backend/data/content.js) - All content data
- [package.json](backend/package.json) - Dependencies

## Next Steps

1. ✅ Backend API is running
2. ✅ Mobile app fetches from API
3. ✅ Skeleton loaders and animations work
4. ✅ NEXTEL branding complete
5. 📋 Optional: Add MongoDB for dynamic content management
6. 📋 Optional: Deploy to production
7. 📋 Optional: Add admin dashboard for content management

## Support & Documentation

- **Expo Documentation**: https://docs.expo.dev
- **Express.js Guide**: https://expressjs.com
- **React Query Docs**: https://tanstack.com/query
- **NativeWind**: https://www.nativewind.dev

## License

MIT - NEXTEL Connect 2026
