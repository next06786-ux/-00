# 前端 Dockerfile - 多阶段构建
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install --registry=https://registry.npmmirror.com
COPY . .
# 修改 vite 配置，输出到 dist 目录
RUN sed -i "s|outDir: '../backend/src/main/resources/static/ui'|outDir: 'dist'|g" vite.config.js && \
    sed -i "s|base: '/ui/'|base: '/'|g" vite.config.js && \
    npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
