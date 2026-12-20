# Tekton Games: the hub and every game in one image, playable offline.
#   docker run --rm -p 127.0.0.1:4400-4408:4400-4408 ghcr.io/filip-kocho/tekton-games
FROM node:24-slim AS build
RUN apt-get update && apt-get install -y --no-install-recommends git ca-certificates && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY index.html ./
COPY hub ./hub
COPY tools ./tools
# Download and build the games, then keep only what is needed to play.
RUN node tools/build-games.mjs && rm -rf games/*/node_modules games/*/.git games/*/.next

FROM node:24-slim
LABEL org.opencontainers.image.title="Tekton Games" \
      org.opencontainers.image.description="Original strategy board games by Filip Kochoski, playable in your browser" \
      org.opencontainers.image.source="https://github.com/filip-kocho/tekton-games" \
      org.opencontainers.image.url="https://filip-kocho.github.io/tekton-games/"
WORKDIR /app
COPY --from=build --chown=node:node /app ./
ENV HOST=0.0.0.0 NODE_ENV=production
USER node
EXPOSE 4400-4408
CMD ["node", "tools/server.mjs"]
