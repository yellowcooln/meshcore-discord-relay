FROM node:24-alpine

RUN apk upgrade --no-cache

WORKDIR /app

COPY package.json package-lock.json ./
# Only Node is needed at runtime. Don't ship npm's bundled dependencies.
RUN npm ci --omit=dev \
    && rm -rf /root/.npm /usr/local/lib/node_modules/npm \
    && rm -f /usr/local/bin/npm /usr/local/bin/npx

COPY src ./src
COPY .env.example ./
COPY channels.json.example ./
COPY webhooks.json.example ./
COPY channels.yaml.example ./
COPY webhooks.yaml.example ./

ENV NODE_ENV=production

CMD ["node", "src/index.js"]
