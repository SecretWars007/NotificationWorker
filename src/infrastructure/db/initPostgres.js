import { Pool } from "pg";
import { logger } from "../../utils/logger.js";

const dbName = process.env.DB_NAME || "notifications";

export const initializeDatabase = async () => {
  // 1️⃣ Conexión inicial a Postgres (sin DB específica)
  const pool = new Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: "postgres",
  });

  // 2️⃣ Retry loop: esperar a que Postgres esté listo
  let retries = 10;
  while (retries) {
    try {
      await pool.query("SELECT 1");
      logger.info("✅ Postgres listo para conexiones");
      break;
    } catch (err) {
      retries--;
      logger.warn(
        `⏳ Postgres no listo, reintentando en 5s... (${retries} intentos restantes)`,
      );
      await new Promise((r) => setTimeout(r, 5000));
    }
  }
  if (retries === 0) {
    await pool.end();
    throw new Error(
      "❌ No se pudo conectar a Postgres después de varios intentos",
    );
  }

  // 3️⃣ Crear DB si no existe
  try {
    const res = await pool.query(
      `SELECT 1 FROM pg_database WHERE datname='${dbName}'`,
    );
    if (res.rowCount === 0) {
      await pool.query(`CREATE DATABASE ${dbName}`);
      logger.info(`🟢 Base de datos "${dbName}" creada automáticamente`);
    } else {
      logger.info(`🟢 Base de datos "${dbName}" ya existe`);
    }
  } catch (err) {
    logger.error(`❌ Error creando base de datos: ${err.message}`);
    throw err;
  } finally {
    await pool.end();
  }

  // 4️⃣ Conexión a DB específica para crear la tabla
  const dbPool = new Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: dbName,
  });

  try {
    await dbPool.query(`
      CREATE TABLE IF NOT EXISTS scheduled_notifications (
        id SERIAL PRIMARY KEY,
        user_id INT NOT NULL,
        message TEXT NOT NULL,
        devicetoken TEXT,
        scheduled_time TIMESTAMP NOT NULL,
        sent_at TIMESTAMP NULL
      )
    `);
    logger.info('🟢 Tabla "scheduled_notifications" creada o ya existe');
  } catch (err) {
    logger.error(`❌ Error creando tabla: ${err.message}`);
    throw err;
  } finally {
    await dbPool.end();
  }

  logger.info("✅ Inicialización de base de datos completada correctamente");
};
