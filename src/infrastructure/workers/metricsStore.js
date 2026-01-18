// Este archivo mantiene métricas en memoria del worker

// Inicializamos métricas
const metrics = {
  sent: 0,
  failed: 0,
};

// Función para incrementar métricas desde el worker
export const incrementSent = () => {
  metrics.sent += 1;
};

export const incrementFailed = () => {
  metrics.failed += 1;
};

// Función para obtener métricas (usada en la ruta /metrics)
export const processMetrics = () => {
  return { ...metrics }; // devuelve copia para no exponer el objeto original
};
