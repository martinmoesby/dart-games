FROM node:24-alpine AS build

WORKDIR /app

# Install dependencies first to maximize Docker layer caching.
COPY package*.json ./
RUN npm ci

# Copy source and create an optimized production build.
COPY . .
RUN npm run build

FROM node:24-alpine AS runtime

WORKDIR /app

# Install a lightweight static file server.
RUN npm install -g serve

# Azure App Service passes the port via the PORT environment variable.
ENV PORT=8080

COPY --from=build /app/build ./build

EXPOSE 8080

CMD ["sh", "-c", "serve -s build -l ${PORT}"]
