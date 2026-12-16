FROM node:20-bookworm-slim
WORKDIR /app
RUN apt-get update \
    && apt-get install -y --no-install-recommends ffmpeg \
    && rm -rf /var/lib/apt/lists/*
COPY package*.json ./
RUN npm ci --omit=dev
COPY server.mjs ./
ENV NODE_ENV=production PORT=8090 DATA_DIR=/data RETENTION_DAYS=60
EXPOSE 8090
VOLUME ["/data"]
CMD ["node", "server.mjs"]
