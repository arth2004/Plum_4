export const logger = {
  log: (message: string, data?: unknown) => {
    console.log(`[v0] ${message}`, data || "")
  },

  error: (message: string, error?: unknown) => {
    console.error(`[v0] ERROR: ${message}`, error || "")
  },

  info: (message: string, data?: unknown) => {
    console.info(`[v0] INFO: ${message}`, data || "")
  },
}
