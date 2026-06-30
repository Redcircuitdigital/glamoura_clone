FROM node:20-alpine AS builder

WORKDIR /app

ARG VITE_SUCCESS_REDIRECT_URL=/dashboard
ARG VITE_WHATSAPP_PROOF_LINK=https://wa.me/2349021158916

ENV VITE_SUCCESS_REDIRECT_URL=${VITE_SUCCESS_REDIRECT_URL}
ENV VITE_WHATSAPP_PROOF_LINK=${VITE_WHATSAPP_PROOF_LINK}

COPY package*.json ./
RUN npm ci

COPY index.html ./
COPY vite.config.js ./
COPY src ./src
COPY public ./public
RUN npm run build

FROM nginx:1.27-alpine AS runner

COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
