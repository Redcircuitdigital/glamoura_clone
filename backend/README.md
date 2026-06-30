# NEXTEL Backend API

A Node.js + Express backend server that provides all content for the NEXTEL Connect mobile application. This backend-driven architecture allows for dynamic content updates without requiring new app releases.

## Features

- ✅ Content-as-a-Service: All app content served via REST API
- ✅ Built with Express.js for fast, lightweight performance
- ✅ CORS-enabled for mobile app integration
- ✅ Compression and helmet security headers
- ✅ Image asset serving with optimization
- ✅ Structured content organization
- ✅ RESTful endpoints for easy consumption
- ✅ Caching-friendly with proper cache headers

## Getting Started

### Prerequisites

- Node.js 16+ 
- npm or yarn
- Environment variables configured (.env file)

### Installation

```bash
cd backend
npm install
```

### Running the Server

**Development mode** (with auto-reload):
```bash
npm run dev
```

**Production mode**:
```bash
npm start
```

The server will start on `http://localhost:5000` by default.

## API Endpoints

### Configuration
- `GET /api/config` - App configuration and metadata
- `GET /health` - Health check endpoint

### Home Screen Content
- `GET /api/home` - All home page sections (hero, why, how, etc.)
- `GET /api/hero` - Hero section
- `GET /api/why-nextel` - Why NEXTEL section
- `GET /api/how-it-works` - How it works earning items
- `GET /api/opportunity` - Opportunity/goldmine section
- `GET /api/videos` - Video content for hero and story sections

### Content Sections
- `GET /api/membership` - Membership benefits
- `GET /api/results` - Gallery/results images and disclaimer
- `GET /api/faqs` - All frequently asked questions
- `GET /api/faqs/:id` - Single FAQ by ID
- `GET /api/announcements` - Current announcements and promotions
- `GET /api/courses` - Available courses/learning paths
- `GET /api/courses/:id` - Single course by ID

### Dashboard
- `GET /api/dashboard` - Dashboard content (courses + announcements)

### Assets
- `GET /assets/:filename` - Serve image assets
- `GET /api/image/:filename` - Image proxy endpoint

## Response Format

All API responses follow a consistent format:

```json
{
  "success": true,
  "data": {
    // endpoint-specific content
  }
}
```

Error responses:
```json
{
  "success": false,
  "error": "Error message"
}
```

## Content Structure

All content is defined in `data/content.js` and structured into logical sections:

- **app**: Application metadata (name, tagline, version, logo)
- **hero**: Hero banner content and CTAs
- **whyNextel**: Why join NEXTEL (3 main points)
- **howItWorks**: 4 earning steps with icons
- **opportunity**: The ₦9 trillion market opportunity
- **membership**: Account activation benefits
- **results**: Gallery/testimonial images
- **videos**: Hero and story video sections
- **faqs**: 5 common questions with answers
- **announcements**: Marketing announcements
- **courses**: Learning paths (4 courses)

## Image Assets

Images are served from `/assets` endpoint and stored in:
```
../glamour-clone/assets/nextel/
```

Currently includes:
- hero-home.jpg
- hero-network.jpg
- gallery-1.jpg through gallery-8.jpg
- And other promotional assets

## Caching Strategy

The API implements aggressive caching for optimal performance:

- **Configuration**: 24-hour cache (1-hour fresh)
- **Content**: 24-hour cache (30-minute fresh)
- **Announcements**: 30-minute cache (5-minute fresh)
- **Images**: Served with static headers (allow browser caching)

Mobile app uses React Query for client-side caching and deduplication.

## Security

- Helmet.js for secure HTTP headers
- CORS enabled for mobile app domains
- Input validation for all endpoints
- No sensitive data exposure

## Environment Variables

Create a `.env` file in the backend root:

```env
PORT=5000
NODE_ENV=development
```

## Database Options

Currently using in-memory data (`data/content.js`). For production, consider:

1. **MongoDB** - Document-based storage for flexible content
2. **PostgreSQL** - Structured relational database
3. **Firebase** - Serverless real-time database

To upgrade, modify `data/content.js` to fetch from a database instead.

## Deployment

### Heroku
```bash
git push heroku main
```

### AWS/Railway/Vercel
Follow platform-specific deployment guides. Set `PORT` environment variable.

### Docker
```dockerfile
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

## Mobile App Integration

The React Native mobile app fetches from this API using:

```javascript
import { useHomeContent } from '../hooks/useContent';

function HomeScreen() {
  const { data: content, isLoading } = useHomeContent();
  
  return (
    // Use content from API
  );
}
```

See `hooks/useContent.js` for all available hooks.

## Monitoring

To monitor API performance:

1. Check server logs for errors
2. Monitor response times
3. Track cache hit rates
4. Monitor image loading success/failure

## Troubleshooting

**Port already in use**: Change `PORT` in .env or kill process using port 5000

**Image not found**: Verify image file exists in `assets/nextel/` directory

**CORS errors**: Check mobile app API base URL matches server URL

**Connection refused**: Ensure backend server is running before launching mobile app

## Future Enhancements

- [ ] Admin dashboard for content management
- [ ] Database integration for dynamic content
- [ ] Image optimization and CDN integration
- [ ] Analytics and error tracking
- [ ] Webhook system for real-time updates
- [ ] GraphQL API alternative
- [ ] Rate limiting and authentication

## Support

For issues or questions, contact the development team.

## License

MIT - NEXTEL Connect 2026
