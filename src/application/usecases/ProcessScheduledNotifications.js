import { logger } from "../../utils/logger.js";

export class ProcessScheduledNotifications {
  constructor(repository, sender) {
    this.repository = repository;
    this.sender = sender;
    this.metrics = { sent: 0, failed: 0 };
  }

  async execute(currentDate) {
    const notifications =
      await this.repository.getPendingNotifications(currentDate);

    if (!notifications.length) {
      logger.info("🔕 No hay notificaciones pendientes.");
      return;
    }

    for (const notification of notifications) {
      if (!notification.isSent()) {
        const success = await this.sender.send(notification);
        if (success) {
          notification.markAsSent();
          await this.repository.markAsSent(notification);
          this.metrics.sent++;
        } else {
          this.metrics.failed++;
        }
      } else {
        logger.warn(`⚠️ Notificación ${notification.id} ya enviada`);
      }
    }

    logger.info(
      `📊 Métricas: Enviadas: ${this.metrics.sent}, Fallidas: ${this.metrics.failed}`,
    );
  }
}
