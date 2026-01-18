import admin from "firebase-admin";
import { logger } from "../../utils/logger.js";
import serviceAccount from "../../../firebase/firebaseServiceAccount.js"; // archivo que creamos arriba

export class FirebaseSender {
  constructor(retries = process.env.RETRY_COUNT || 3) {
    if (!admin.apps.length) {
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
      });
    }
    this.retries = parseInt(retries);
  }

  async send(notification) {
    if (!notification.devicetoken) {
      logger.warn(
        `⚠️ Notificación ${notification.id} sin token de dispositivo`,
      );
      return false;
    }

    let attempt = 0;
    while (attempt < this.retries) {
      try {
        const response = await admin.messaging().send({
          token: notification.devicetoken,
          notification: {
            title: "Nueva notificación",
            body: notification.message,
          },
        });
        logger.info(
          `📨 Notificación ${notification.id} enviada FCM: ${response}`,
        );
        return true;
      } catch (err) {
        attempt++;
        logger.error(
          `❌ Error notificación ${notification.id}, intento ${attempt}: ${err.message}`,
        );
        await new Promise((res) => setTimeout(res, 2000));
      }
    }

    logger.error(
      `❌ Notificación ${notification.id} fallida tras ${this.retries} intentos`,
    );
    return false;
  }
}
