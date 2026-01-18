# -----------------------------
# Stage 1: Build
# -----------------------------
FROM node:20-alpine AS builder

# Directorio de trabajo
WORKDIR /usr/src/app

# Copiar archivos de dependencias
COPY package*.json ./

# Instalar solo dependencias de producción y limpiar cache
RUN npm ci --only=production && npm cache clean --force

# Copiar solo el código necesario
COPY src ./src
COPY firebase ./firebase


# -----------------------------
# Stage 2: Imagen final mínima
# -----------------------------
FROM node:20-alpine AS production

WORKDIR /usr/src/app

# Copiar node_modules desde builder
COPY --from=builder /usr/src/app/node_modules ./node_modules

# Copiar código necesario
COPY --from=builder /usr/src/app/src ./src
COPY --from=builder /usr/src/app/firebase ./firebase
COPY --from=builder /usr/src/app/package*.json ./

# Verificación rápida
RUN ls -l /usr/src/app/src \
    && test -f src/index.js || (echo "❌ index.js no encontrado" && exit 1)

# Variable de entorno
ENV NODE_ENV=production

# Comando por defecto
CMD ["node", "src/index.js"]
