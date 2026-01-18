import { Router } from "express";
import { logger } from "../utils/logger.js";
import { processMetrics } from "../infrastructure/workers/metricsStore.js"; // objeto que lleva conteo de notificaciones

const router = Router();

/**
 * @swagger
 * /metrics:
 *   get:
 *     summary: Métricas del worker
 *     description: Retorna cantidad de notificaciones enviadas y fallidas
 *     responses:
 *       200:
 *         description: Métricas
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 sent:
 *                   type: integer
 *                   example: 10
 *                 failed:
 *                   type: integer
 *                   example: 2
 */
router.get("/metrics", (req, res) => {
  res.json(processMetrics());
});

export default router;
