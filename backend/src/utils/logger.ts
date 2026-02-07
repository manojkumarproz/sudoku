/* Simple logger shim; swap with pino/winston later */
export const logger = {
  info: console.log,
  warn: console.warn,
  error: console.error,
};
