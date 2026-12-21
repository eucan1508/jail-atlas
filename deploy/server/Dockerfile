# One image for the site, the roster refresh, and database tasks on the self-hosted server.
FROM node:22-bookworm-slim

RUN apt-get update \
  && apt-get install -y --no-install-recommends ca-certificates curl \
  && rm -rf /var/lib/apt/lists/*
RUN corepack enable
ENV COREPACK_ENABLE_DOWNLOAD_PROMPT=0

WORKDIR /app
COPY . .
RUN corepack pnpm install --frozen-lockfile \
  && corepack pnpm -r --filter "./packages/**" --if-present build

ENV NODE_ENV=production
