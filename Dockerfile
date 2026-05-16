# Etapa 1: Construcción (Build)
FROM node:20-alpine as build
WORKDIR /app

# Copiamos e instalamos dependencias primero (aprovecha el caché de Docker)
COPY package*.json ./
RUN npm install

# Copiamos el resto del código
COPY . .

# Recibimos las variables desde docker-compose para inyectarlas en Vite
ARG VITE_API_URL
ARG VITE_CLERK_PUBLISHABLE_KEY
ENV VITE_API_URL=$VITE_API_URL
ENV VITE_CLERK_PUBLISHABLE_KEY=$VITE_CLERK_PUBLISHABLE_KEY

# Ejecutamos el build de Vite
RUN npm run build

# Etapa 2: Servidor Web (Producción)
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]