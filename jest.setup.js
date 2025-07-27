// Jest setup file to suppress console.error during tests
// This allows tests to run with cleaner output while still testing error conditions

// Store the original console.error
const originalConsoleError = console.error;

// Suppress console.error during tests
beforeAll(() => {
  console.error = () => {}; // Suppress console.error
});

// Restore console.error after tests
afterAll(() => {
  console.error = originalConsoleError;
}); 