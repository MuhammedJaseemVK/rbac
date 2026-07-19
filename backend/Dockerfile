FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
COPY backend/package.json backend/package.json
COPY frontend/package.json frontend/package.json
RUN npm ci
COPY backend backend
RUN npm run build --workspace=@rbac-system/backend

FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY package*.json ./
COPY backend/package.json backend/package.json
RUN npm ci --omit=dev
COPY --from=builder /app/backend/dist backend/dist
WORKDIR /app/backend
EXPOSE 4000
CMD ["npm", "run", "start"]
