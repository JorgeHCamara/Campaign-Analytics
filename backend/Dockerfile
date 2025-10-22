############################################################
# Development-only Dockerfile for Ads Analytics API (NestJS)
# - Simple, reliable dev image with hot-reload
# - No production stages included (DEV oriented)
############################################################

FROM node:20-alpine AS development

WORKDIR /app

# Helpful tools for shells and scripts
RUN apk add --no-cache bash

# Environment for reliable file watching inside Docker (Windows/macOS)
ENV NODE_ENV=development \
    CHOKIDAR_USEPOLLING=1 \
    WATCHPACK_POLLING=true

# Install dependencies first to leverage layer caching
COPY package*.json ./
RUN npm ci

# Copy the application source
COPY . .

# Expose API and optional debug ports
EXPOSE 3000 9229

# Default command: NestJS in watch mode (hot-reload)
CMD ["npm", "run", "start:dev"]
