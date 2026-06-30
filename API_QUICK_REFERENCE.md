# API Integration Quick Reference

Quick examples for integrating NEXTEL API content into React Native screens.

## Installation & Setup

1. **Start Backend:**
   ```bash
   cd backend
   npm install
   npm run dev
   ```

2. **Start Mobile App:**
   ```bash
   cd glamour-clone
   npm install
   npm start
   ```

3. **Environment Configuration:**
   Set `EXPO_PUBLIC_API_BASE_URL` in `.env`:
   ```env
   EXPO_PUBLIC_API_BASE_URL=http://localhost:5000
   ```

---

## Basic Usage Pattern

### 1. Fetch Data with Hook
```javascript
import { useHomeContent, SkeletonLoader } from '../hooks/useContent';
import { SkeletonHero } from '../components/SkeletonLoader';

function MyScreen() {
  const { data: content, isLoading, error } = useHomeContent();
  
  if (isLoading) return <SkeletonHero />;
  if (error) return <ErrorMessage error={error} />;
  
  return <Content data={content} />;
}
```

### 2. Use Content with Fallback
```javascript
const hero = content?.hero || {
  title: "Default title",
  subtitle: "Default subtitle",
};

return (
  <Text>{hero.title}</Text>
  <Text>{hero.subtitle}</Text>
);
```

### 3. Handle Loading States
```javascript
{isLoading ? (
  <SkeletonCarousel count={4} itemWidth={270} />
) : (
  <FlatList data={data} ... />
)}
```

---

## Available Hooks

### Configuration
```javascript
import { useAppConfig } from '../hooks/useContent';

function Header() {
  const { data: config } = useAppConfig();
  return <Text>{config?.name}</Text>;
}
```

### Home Content (All Sections)
```javascript
import { useHomeContent } from '../hooks/useContent';

const { data: { hero, howItWorks, opportunity, videos } } = useHomeContent();
```

### Individual Sections
```javascript
import { 
  useHeroContent,
  useHowItWorks,
  useOpportunity,
  useMembership,
  useResults,
  useVideos,
} from '../hooks/useContent';

// Each returns { data, isLoading, error, isFetching, ... }
const heroContent = useHeroContent();
const earning = useHowItWorks();
```

### Learning Content
```javascript
import { useCourses, useCourse, useFaqs, useFaq } from '../hooks/useContent';

// All courses
const { data: allCourses } = useCourses();

// Single course by ID
const { data: course } = useCourse(1);

// All FAQs
const { data: allFaqs } = useFaqs();

// Single FAQ by ID
const { data: faq } = useFaq(2);
```

### Dynamic Content
```javascript
import { useAnnouncements, useDashboardContent } from '../hooks/useContent';

// Current announcements (refreshes every 5 min)
const { data: announcements } = useAnnouncements();

// Dashboard content (courses + announcements)
const { data: dashboard } = useDashboardContent();
```

---

## Skeleton Loaders

### Use Appropriate Skeleton for Content Type

```javascript
// Hero section
import { SkeletonHero } from '../components/SkeletonLoader';
{isLoading && <SkeletonHero />}

// Generic loader
import { SkeletonLoader } from '../components/SkeletonLoader';
{isLoading && <SkeletonLoader rows={4} />}

// Carousel/list
import { SkeletonCarousel } from '../components/SkeletonLoader';
{isLoading && <SkeletonCarousel count={4} itemWidth={270} />}

// Images
import { SkeletonImage } from '../components/SkeletonLoader';
{imageLoading && <SkeletonImage height={200} />}

// Lists with avatars
import { SkeletonListItem } from '../components/SkeletonLoader';
{isLoading && <SkeletonListItem count={3} />}

// Featured section
import { SkeletonFeatured } from '../components/SkeletonLoader';
{isLoading && <SkeletonFeatured />}

// Card content
import { SkeletonCard } from '../components/SkeletonLoader';
{isLoading && <SkeletonCard count={3} />}

// Text blocks
import { SkeletonText } from '../components/SkeletonLoader';
{isLoading && <SkeletonText lines={3} widths={['100%', '80%', '70%']} />}
```

---

## Real-World Examples

### Example 1: Home Screen with API
```javascript
import React from 'react';
import { Text, View, FlatList } from 'react-native';
import { useHomeContent } from '../hooks/useContent';
import { SkeletonHero, SkeletonCarousel } from '../components/SkeletonLoader';
import { colors } from '../theme/colors';

export function HomeScreen() {
  const { data: content, isLoading } = useHomeContent();
  
  const hero = content?.hero || {};
  const howItWorks = content?.howItWorks || {};
  
  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      {/* Hero Section */}
      {isLoading ? (
        <SkeletonHero />
      ) : (
        <View>
          <Text style={{ fontSize: 32, fontWeight: 'bold' }}>
            {hero.title}
          </Text>
          <Text style={{ marginTop: 12, fontSize: 16 }}>
            {hero.subtitle}
          </Text>
        </View>
      )}
      
      {/* Earning Steps */}
      {isLoading ? (
        <SkeletonCarousel count={4} />
      ) : (
        <FlatList
          horizontal
          data={howItWorks.items}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <View style={{ width: 270 }}>
              <Text>{item.title}</Text>
              <Text>{item.body}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
}
```

### Example 2: FAQ Screen
```javascript
import React, { useState } from 'react';
import { Text, View, Pressable, FlatList } from 'react-native';
import { useFaqs } from '../hooks/useContent';
import { SkeletonLoader } from '../components/SkeletonLoader';
import { colors } from '../theme/colors';

export function FAQScreen() {
  const { data: faqs, isLoading } = useFaqs();
  const [expanded, setExpanded] = useState(null);
  
  if (isLoading) return <SkeletonLoader rows={5} />;
  
  return (
    <FlatList
      data={faqs}
      keyExtractor={item => item.id}
      renderItem={({ item }) => (
        <Pressable onPress={() => setExpanded(expanded === item.id ? null : item.id)}>
          <Text style={{ fontWeight: 'bold', fontSize: 16 }}>
            {item.question}
          </Text>
          {expanded === item.id && (
            <Text style={{ marginTop: 12, color: colors.muted }}>
              {item.answer}
            </Text>
          )}
        </Pressable>
      )}
    />
  );
}
```

### Example 3: Courses with Caching
```javascript
import { useCourses, useCourse } from '../hooks/useContent';
import { SkeletonCarousel } from '../components/SkeletonLoader';

function CoursesSection() {
  const { data: courses, isLoading } = useCourses();
  // Automatically cached for 24 hours!
  
  if (isLoading) return <SkeletonCarousel />;
  
  return (
    <FlatList
      data={courses}
      renderItem={({ item }) => (
        <CourseCard 
          title={item.title}
          description={item.description}
          level={item.level}
        />
      )}
    />
  );
}

function CourseDetail({ courseId }) {
  const { data: course, isLoading } = useCourse(courseId);
  // Lazy-loads single course details
  
  if (isLoading) return <SkeletonFeatured />;
  
  return (
    <View>
      <Text>{course?.title}</Text>
      <Text>{course?.description}</Text>
    </View>
  );
}
```

### Example 4: Dynamic Dashboard
```javascript
import { useDashboardContent } from '../hooks/useContent';

function DashboardScreen() {
  const { data: dashboard, isLoading, refetch } = useDashboardContent();
  
  return (
    <ScrollView refreshControl={
      <RefreshControl 
        refreshing={isLoading} 
        onRefresh={refetch}
      />
    }>
      {/* Courses Section */}
      <FlatList
        data={dashboard?.courses}
        renderItem={({ item }) => <CourseCard {...item} />}
      />
      
      {/* Announcements Section */}
      <FlatList
        data={dashboard?.announcements}
        renderItem={({ item }) => <AnnouncementBanner {...item} />}
      />
    </ScrollView>
  );
}
```

---

## Caching Behavior

### Stale Time by Content Type

```javascript
// Short stale times - refresh often
useAnnouncements()      // 5 minutes (promotions change often)

// Medium stale times - refresh occasionally
useHomeContent()        // 30 minutes
useHeroContent()        // 30 minutes
useHowItWorks()         // 30 minutes

// Long stale times - stable content
useAppConfig()          // 1 hour
useFaqs()               // 1 hour
useCourses()            // 30 minutes

// Cache persistence times (how long data stays in memory)
// 24 hours for most content
// 30 minutes for announcements
```

### Manual Cache Management

```javascript
import { useQueryClient } from '@tanstack/react-query';

function MyComponent() {
  const queryClient = useQueryClient();
  
  // Force refetch immediately
  const handleRefresh = () => {
    queryClient.invalidateQueries(['home']);
  };
  
  // Manually set data
  const handleUpdate = () => {
    queryClient.setQueryData(['home'], newData);
  };
  
  return (
    <Button onPress={handleRefresh} title="Refresh" />
  );
}
```

---

## Error Handling

### Basic Error Display
```javascript
const { data, isLoading, error } = useHomeContent();

if (error) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Failed to load content</Text>
      <Text>{error.message}</Text>
    </View>
  );
}
```

### Retry Logic
```javascript
const { data, isLoading, error, refetch } = useHomeContent();

if (error) {
  return (
    <Pressable onPress={() => refetch()}>
      <Text>Try Again</Text>
    </Pressable>
  );
}
```

### Fallback Content
```javascript
const { data: apiContent, isLoading } = useHomeContent();

// Use API content if available, fall back to hardcoded
const content = apiContent || {
  hero: { title: 'Welcome to NEXTEL', subtitle: '...' },
  courses: [],
};
```

---

## Performance Tips

### 1. Avoid Over-Fetching
```javascript
// ❌ Bad: Fetching same data multiple times
function Screen1() {
  const { data: faq } = useFaqs();
}
function Screen2() {
  const { data: faq } = useFaqs();
}
// React Query automatically shares this query!

// ✅ Good: Data shared via React Query
// No network requests made twice
```

### 2. Use Selective Fetching
```javascript
// ❌ Bad: Fetch entire home page
const { data: allContent } = useHomeContent();
// Then use only hero section

// ✅ Good: Fetch only needed section
const { data: hero } = useHeroContent();
```

### 3. Lazy Load Data
```javascript
// ❌ Bad: Load all courses immediately
const { data: courses } = useCourses();

// ✅ Good: Load only when needed
const [showCourses, setShowCourses] = useState(false);
const { data: courses, enabled: showCourses } = useCourses();
```

---

## API Endpoint Reference

### GET Endpoints
```
/api/config                 → App metadata
/api/home                   → All home sections
/api/hero                   → Hero banner
/api/how-it-works          → Earning steps
/api/why-nextel            → Value propositions
/api/opportunity           → Market opportunity
/api/membership            → Activation benefits
/api/results               → Gallery section
/api/videos                → Video metadata
/api/faqs                  → All FAQs
/api/faqs/:id              → Single FAQ
/api/courses               → All courses
/api/courses/:id           → Single course
/api/announcements         → Current announcements
/api/dashboard             → Dashboard content
/assets/:filename          → Static images
/api/image/:filename       → Image proxy
/health                    → Server health check
```

### Response Format
```json
{
  "success": true,
  "data": {
    // Endpoint-specific content
  }
}
```

---

## Development Workflow

### 1. Update Content
```bash
# Edit backend/data/content.js
# Server auto-reloads (nodemon watching)
```

### 2. View Changes
```javascript
// React Query automatically refetches after stale time
// Or manually call refetch()
const { refetch } = useHomeContent();
refetch();
```

### 3. No App Update Needed
```
✅ Users automatically get new content
✅ No need for new app release
✅ Instant updates across all devices
```

---

## Troubleshooting

### "Cannot connect to API"
```
1. Verify backend running: curl http://localhost:5000/health
2. Check API URL in .env: EXPO_PUBLIC_API_BASE_URL=http://localhost:5000
3. For physical device: Use your computer's local IP
```

### "Skeleton loader stuck"
```
1. Check Network tab - is API request being made?
2. Check React Query DevTools for errors
3. Verify API response format matches expected schema
```

### "Content not updating"
```
1. Manual refetch: const { refetch } = useHomeContent(); refetch();
2. Clear cache: queryClient.invalidateQueries()
3. Check stale times - content might not be marked stale yet
```

---

## More Information

- **Setup Guide:** [SETUP_GUIDE.md](SETUP_GUIDE.md)
- **API Documentation:** [backend/README.md](backend/README.md)
- **Implementation Details:** [IMPLEMENTATION_SUMMARY.md](IMPLEMENTATION_SUMMARY.md)
- **React Query Docs:** https://tanstack.com/query/latest
- **Expo Documentation:** https://docs.expo.dev
