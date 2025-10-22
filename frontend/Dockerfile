# Frontend Dev Dockerfile (Vite)
# Use Node 22 to satisfy Vite v7 engine requirement
FROM node:22-alpine

# Create app directory
WORKDIR /app

# Install dependencies first (leverage Docker cache)
COPY package.json package-lock.json* ./
RUN npm install --no-audit --no-fund

# Copy the rest of the source
COPY . .

# Vite dev server
EXPOSE 5173
ENV HOST=0.0.0.0
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0", "--port", "5173"]
