FROM node:24-bookworm-slim
ENV NODE_ENV=production PORT=8080
WORKDIR /app
COPY package.json .
COPY src ./src
USER node
EXPOSE 8080
CMD ["node", "src/index.ts"]
