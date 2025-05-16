const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// Route for the root endpoint
app.get('/', (req, res) => {
  res.send('Hello, World!');
});

// Route to confirm tea pot
app.get("/confirm-teapot", (req, res) => {
  res.status(418).json({ message: "You are in fact, a tea-pot"});
});

app.get("/api/game", (req, res) => {
  res.json({
    game: "Secret",
    status: "Unknown",
    rules: "Each player must guess the secret word",
  });
});

// New endpoint from Stephen
app.get('/api/status', (req, res) => {
  res.json({ status: 'active', timestamp: new Date().toISOString() });
});

// Start the server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
