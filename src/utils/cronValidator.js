import cron from "node-cron";
import { logger } from "./logger.js";

export const validateCron = (cronExpression) => {
  if (!cron.validate(cronExpression)) {
    logger.error(`Cron inválido: ${cronExpression}`);
    throw new Error(`Cron inválido: ${cronExpression}`);
  }
  logger.info(`Cron válido: ${cronExpression}`);
};
