const express = require("express");
const app = express();
const port = process.env.PORT || 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// Route for the root endpoint
app.get("/", (req, res) => {
  res.send("Hello, World!");
});

// Route to confirm tea pot
app.get("/confirm-teapot", (req, res) => {
  res.status(418).json({ message: "You are in fact, a tea-pot" });
});

//get users route
app.get("/users", (request, response) => {
  const users = [
    { id: 1, name: "Jane Doe" },
    { id: 2, name: "John Smith" },
  ];
  response.json(users);
});

// Start the server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
