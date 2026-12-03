FROM node:22-alpine

WORKDIR /app

# RUN corepack enable && corepack prepare pnpm@10.20.0 --activate

COPY package.json package-lock.json ./

RUN npm ci

COPY . .

EXPOSE 3000

CMD ["sh", "-lc", "CI=true npm exec next dev -H 0.0.0.0 -p 3000"]




# for bun -->
# FROM oven/bun:1

# WORKDIR /app

# COPY package.json bun.lock ./

# RUN bun install --frozen-lockfile

# COPY . .

# EXPOSE 3000

# CMD ["sh", "-lc", "CI=true bunx next dev -H 0.0.0.0 -p 3000"]