# Multi-stage build for production optimization
FROM node:18-alpine AS builder

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production && npm cache clean --force

# Copy source code
COPY . .

# Build arguments for environment variables
ARG REACT_APP_API_URL
ARG REACT_APP_SOCKET_URL
ARG REACT_APP_STRIPE_PUBLISHABLE_KEY

ENV REACT_APP_API_URL=$REACT_APP_API_URL
ENV REACT_APP_SOCKET_URL=$REACT_APP_SOCKET_URL
ENV REACT_APP_STRIPE_PUBLISHABLE_KEY=$REACT_APP_STRIPE_PUBLISHABLE_KEY

# Build the application
RUN npm run build

# Production stage with nginx
FROM nginx:alpine AS production

# Install security updates
RUN apk update && apk upgrade

# Copy built application
COPY --from=builder /app/build /usr/share/nginx/html

# Copy nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Create non-root user
RUN addgroup -g 1001 -S nodejs
RUN adduser -S freelance -u 1001

# Change ownership of nginx files
RUN chown -R freelance:nodejs /usr/share/nginx/html
RUN chown -R freelance:nodejs /var/cache/nginx
RUN chown -R freelance:nodejs /var/log/nginx
RUN chown -R freelance:nodejs /etc/nginx/conf.d
RUN chown -R freelance:nodejs /run

# Create pid file with correct permissions
RUN touch /run/nginx.pid && chown freelance:nodejs /run/nginx.pid

# Install curl for health checks
RUN apk add --no-cache curl

# Switch to non-root user
USER freelance

# Expose port
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:3000 || exit 1

# Start nginx
CMD ["nginx", "-g", "daemon off;"]
