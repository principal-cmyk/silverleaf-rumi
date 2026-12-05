# One image for every Railway service. Each service sets RUMI_ENTRY to the file it runs:
#   bot        -> bot/whatsapp-bot.js
#   dashboard  -> dashboard/index.js
# and points RAILWAY_DOCKERFILE_PATH at this file. Build context is the repo root.
FROM node:22-bookworm-slim

# ffmpeg for audio/video, Chromium for PDF rendering, libs for the canvas module, fonts for non-Latin scripts.
RUN apt-get update && apt-get install -y --no-install-recommends \
      ffmpeg chromium ca-certificates \
      libcairo2 libpango-1.0-0 libpangocairo-1.0-0 libjpeg62-turbo libgif7 librsvg2-2 \
      fonts-noto-core fonts-noto-ui-core fonts-noto-color-emoji \
    && rm -rf /var/lib/apt/lists/*

ENV NODE_ENV=production \
    PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium \
    CHROME_PATH=/usr/bin/chromium

WORKDIR /app
COPY . .

RUN cd bot && npm ci --omit=dev --no-audit --no-fund \
 && cd ../dashboard && npm ci --omit=dev --no-audit --no-fund \
 && cd ../portal && npm ci --include=dev --no-audit --no-fund \
 && npx vite build --outDir ../dashboard/portal-frontend/dist --emptyOutDir \
 && cd .. && rm -rf portal/node_modules

# Shell form so the service's RUMI_ENTRY decides what runs.
CMD ["sh", "-c", "exec node ${RUMI_ENTRY:?set RUMI_ENTRY to the file this service runs}"]
