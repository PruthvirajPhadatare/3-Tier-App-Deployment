# Stage 1 — Build React App
FROM node:18 as build

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build


# Stage 2 — Nginx Server
FROM nginx:latest

COPY nginx.conf /etc/nginx/conf.d/default.conf

# copy built frontend from previous stage
COPY --from=build /app/build /usr/share/nginx/html
