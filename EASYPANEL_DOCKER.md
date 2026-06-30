# EasyPanel Docker Deployment

This repository can be deployed to EasyPanel as:

- Frontend only (recommended for current setup)
- Frontend + optional backend API

## 1) Frontend-only deployment (recommended)

Use the root `Dockerfile`.

### Local test

```bash
docker build -t glamoura-web .
docker run --rm -p 8080:80 glamoura-web
```

Open `http://localhost:8080`.

### EasyPanel settings

- Build context: `.`
- Dockerfile path: `Dockerfile`
- Exposed port: `80`
- Health check path: `/health`

Optional build args (if you want to override defaults):

- `VITE_SUCCESS_REDIRECT_URL=/dashboard`
- `VITE_WHATSAPP_PROOF_LINK=https://wa.me/2349021158916`

No Nginx service is required on your host. Nginx is already inside the container.

## 2) Optional backend deployment

Use `backend/Dockerfile` if you still need legacy API endpoints.

### Local test

```bash
docker build -t glamoura-backend ./backend
docker run --rm -p 5000:5000 \
  -e NODE_ENV=production \
  -e HOST=0.0.0.0 \
  -e PORT=5000 \
  -e PAYSTACK_SECRET_KEY=your_secret \
  glamoura-backend
```

### Backend environment variables for EasyPanel

- `NODE_ENV=production`
- `HOST=0.0.0.0`
- `PORT=5000`
- `PAYSTACK_SECRET_KEY=...`
- `PAYSTACK_PUBLIC_KEY=...`
- `SUCCESS_REDIRECT_URL=/dashboard`
- `MONGODB_URI=...` (optional)

## 3) Optional compose deployment

If your EasyPanel setup supports compose input, use `docker-compose.easypanel.yml`.

```bash
docker compose -f docker-compose.easypanel.yml up --build
```