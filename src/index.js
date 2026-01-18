import "dotenv/config";
import app from "./app.js";
import { logger } from "./utils/logger.js";
import { initializeDatabase } from "./infrastructure/db/initPostgres.js";

const startApp = async () => {
  try {
    await initializeDatabase(); // <-- Inicializa DB y tabla
    app.listen(process.env.PORT || 4000, () => {
      logger.info("🔔 Worker Service activo en puerto 4000");
    });
  } catch (err) {
    logger.error("❌ No se pudo inicializar la base de datos. Abortando...");
    process.exit(1);
  }
};

startApp();
