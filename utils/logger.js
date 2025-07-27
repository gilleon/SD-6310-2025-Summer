// Simple logger utility that respects test environment
export const logger = {
  error: (message, error) => {
    // Only log errors when not in test environment
    if (process.env.NODE_ENV !== 'test') {
      console.error(message, error);
    }
  },
  
  info: (message) => {
    if (process.env.NODE_ENV !== 'test') {
      console.log(message);
    }
  }
}; 