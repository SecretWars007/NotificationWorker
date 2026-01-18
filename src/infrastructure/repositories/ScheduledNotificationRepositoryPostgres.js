import { Pool } from "pg";
import { Notification } from "../../domain/entities/Notification.js";
import { logger } from "../../utils/logger.js";
import { incrementSent } from "../../infrastructure/workers/metricsStore.js";


export class ScheduledNotificationRepositoryPostgres {
  constructor() {
    this.pool = new Pool({
      host: process.env.DB_HOST,
      port: process.env.DB_PORT,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
    });
  }

  async getPendingNotifications(currentDate) {
    const res = await this.pool.query(
      // "SELECT * FROM scheduled_notifications WHERE sent_at IS NULL AND scheduled_time <= $1",
      "SELECT * FROM scheduled_notifications WHERE sent_at IS NULL",
      // [currentDate],
    );
    logger.info(`📌 ${res.rows.length} notificaciones pendientes obtenidas`);
    return res.rows.map((row) => new Notification(row));
  }

  async markAsSent(notification) {
    await this.pool.query(
      "UPDATE scheduled_notifications SET sent_at=$1 WHERE id=$2",
      [notification.sent_at, notification.id],
    );
    logger.info(`✅ Notificación ${notification.id} marcada como enviada`);
    incrementSent(); // actualiza métricas globales
  }
}
