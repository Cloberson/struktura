# Dockerfile dla Struktura Budowlana Website
# Build stage
FROM node:18-alpine AS builder

WORKDIR /app

# Kopiuj package files
COPY package*.json ./

# Instaluj zależności
RUN npm ci

# Kopiuj kod
COPY . .

# Build aplikacji
RUN npm run build

# Runtime stage
FROM node:18-alpine

WORKDIR /app

# Instaluj tylko production dependencies
COPY package*.json ./
RUN npm ci --production

# Kopiuj built aplikację z builder stage
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY next.config.ts ./

# Expose port
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3000', (r) => {if (r.statusCode !== 200) throw new Error(r.statusCode)})"

# Run aplikacji
CMD ["npm", "start"]
