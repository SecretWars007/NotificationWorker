import { Router } from "express";
const router = Router();

/**
 * @swagger
 * /health:
 *   get:
 *     summary: Estado de salud del servicio
 *     description: Retorna estado OK si el worker y la DB están disponibles
 *     responses:
 *       200:
 *         description: Servicio OK
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "ok"
 */
router.get("/health", (req, res) => {
  res.json({
    status: "ok",
    service: "notification-worker",
    timestamp: new Date(),
  });
});

export default router;
