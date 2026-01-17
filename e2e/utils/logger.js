const { log: detoxLog } = require('detox');

/**
 * Custom logger that logs to:
 * 1. Detox (terminal/artifacts)
 * 2. Console (Jest HTML Reporter)
 */
const logger = {
  /**
   * Log a test step.
   * @param {string} message 
   */
  step: async (message) => {
    const timestamp = new Date().toLocaleTimeString();
    const logMessage = `[STEP] ${message}`;
    
    // 1. Log to Detox
    detoxLog.info(message);
    
    // 2. Log to Console
    console.log(`${timestamp} ${logMessage}`);
  },

  info: (message) => {
    detoxLog.info(message);
    console.log(`[INFO] ${message}`);
  },

  debug: (message) => {
    detoxLog.debug(message);
  },

  error: (message) => {
    detoxLog.error(message);
    console.error(`[ERROR] ${message}`);
  },

  warn: (message) => {
    detoxLog.warn(message);
    console.warn(`[WARN] ${message}`);
  }
};

module.exports = logger;
