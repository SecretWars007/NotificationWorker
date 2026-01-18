import express from "express";
import healthRoutes from "./routes/health.routes.js";
import metricsRoutes from "./routes/metrics.routes.js";
import { swaggerSetup } from "./swagger.js";
import { startWorker } from "./infrastructure/workers/notificationWorker.js";
import { initializeDatabase } from "./infrastructure/db/initPostgres.js";
import { logger } from "./utils/logger.js";

const app = express();

const startApp = async () => {
  try {
    // 1️⃣ Inicializar DB
    await initializeDatabase();

    // 2️⃣ Configurar rutas
    app.use(healthRoutes);
    app.use(metricsRoutes);

    // 3️⃣ Configurar Swagger
    swaggerSetup(app);

    // 4️⃣ Iniciar worker en background (no bloquea)
    startWorker();

    logger.info("🔔 App lista y worker ejecutándose");
    logger.info("📄 Swagger disponible: http://localhost:4000/api-docs");
  } catch (err) {
    logger.error(`❌ Error inicializando la app: ${err.message}`);
    process.exit(1);
  }
};

startApp();

export default app;
