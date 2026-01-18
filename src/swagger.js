import swaggerJsdoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Notification Worker API",
      version: "1.0.0",
      description: "API para monitoreo de worker y estado de notificaciones",
    },
    servers: [
      {
        url: "http://localhost:4000",
      },
    ],
  },
  apis: ["./src/routes/*.js"], // rutas donde pondremos los comentarios @swagger
};

export const specs = swaggerJsdoc(options);

export const swaggerSetup = (app) => {
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs));
};
