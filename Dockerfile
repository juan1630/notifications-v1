FROM node:22.23.2-alpine

WORKDIR /app

COPY package.json package-lock.json ./

RUN npm ci --legacy-peer-deps --no-audit --no-fund

COPY . .

RUN npm run build

# CMD ["npm", "run", "start:prod"]