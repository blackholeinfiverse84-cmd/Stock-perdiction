# Frontend Dockerfile - Trading Dashboard React Application
FROM node:18-alpine AS builder

WORKDIR /app

# Copy package files
COPY trading-dashboard/package*.json ./

# Install dependencies
RUN npm ci

# Copy source code
COPY trading-dashboard/ .

# Build the Vite application
RUN npm run build

# Production stage
FROM node:18-alpine

WORKDIR /app

# Install serve to run the built application
RUN npm install -g serve

# Copy built application from builder
COPY --from=builder /app/dist ./dist

# Copy public directory if it exists
COPY trading-dashboard/public ./public 2>/dev/null || true

# Expose port
EXPOSE 5173

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
  CMD npm exec -- curl -f http://localhost:5173 || exit 1

# Start the application
# For development with hot reload, use: npm run dev
# For production, use: serve
CMD ["serve", "-s", "dist", "-l", "5173"]
