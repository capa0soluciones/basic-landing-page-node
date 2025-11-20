# Use Node.js 20 LTS (Iron) - Fixed version for production
FROM node:20.10.0-alpine

# Set working directory
WORKDIR /app

# Copy package files first (for better Docker layer caching)
COPY src/package*.json ./

# Install production dependencies
# Using npm install instead of npm ci since package-lock.json is not committed to git
RUN npm install --omit=dev && npm cache clean --force

# Copy the rest of the application
COPY src/ ./

# Create non-root user for security
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nodejs -u 1001 && \
    chown -R nodejs:nodejs /app

# Switch to non-root user
USER nodejs

# Expose port
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3000/health', (r) => {process.exit(r.statusCode === 200 ? 0 : 1)})"

# Start application
CMD ["node", "server.js"]

