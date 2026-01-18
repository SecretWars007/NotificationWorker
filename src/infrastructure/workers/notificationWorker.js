import cron from "node-cron";
import { ProcessScheduledNotifications } from "../../application/usecases/ProcessScheduledNotifications.js";
import { ScheduledNotificationRepositoryPostgres } from "../repositories/ScheduledNotificationRepositoryPostgres.js";
import { FirebaseSender } from "../../adapters/sender/FirebaseSender.js";
import { validateCron } from "../../utils/cronValidator.js";
import { logger } from "../../utils/logger.js";

export const startWorker = () => {
  const repository = new ScheduledNotificationRepositoryPostgres();
  const sender = new FirebaseSender();
  const useCase = new ProcessScheduledNotifications(repository, sender);

  const cronExpression = process.env.WORKER_CRON || "* * * * * *";
  validateCron(cronExpression);

  logger.info(`⏱️ Worker programado con CRON: ${cronExpression}`);

  cron.schedule(cronExpression, async () => {
    const now = new Date();
    logger.info(`⏰ Ejecutando worker: ${now.toISOString()}`);
    await useCase.execute(now);
  });
};
