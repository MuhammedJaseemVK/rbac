FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
COPY backend/package.json backend/package.json
COPY frontend/package.json frontend/package.json
RUN npm ci
COPY frontend frontend
ARG NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL
RUN npm run build --workspace=@rbac-system/frontend
FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY package*.json ./
COPY frontend/package.json frontend/package.json
RUN npm ci --omit=dev
COPY --from=builder /app/frontend/.next frontend/.next
COPY --from=builder /app/frontend/public frontend/public
COPY --from=builder /app/frontend/next.config.ts frontend/next.config.ts
WORKDIR /app/frontend
EXPOSE 3000
CMD ["npm", "run", "start"]
