// Utility functions for logging
const logger = {
  info: (message) => console.log(`ℹ️  ${message}`),
  error: (message) => console.error(`❌ ${message}`),
  success: (message) => console.log(`✅ ${message}`)
};

module.exports = logger;