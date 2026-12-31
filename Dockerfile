FROM node:24-alpine AS gradnja
WORKDIR /src
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npx ng build

FROM nginxinc/nginx-unprivileged:stable-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=gradnja /src/dist/spletna-aplikacija/browser/ /usr/share/nginx/html/
EXPOSE 8080
