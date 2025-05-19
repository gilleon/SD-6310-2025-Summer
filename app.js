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

// Endpoint from Lora
app.get('/api/fortune-cookie', (req, res) => {
  const fortunes = [
    "You will debug on the first try today... just kidding.",
    "A mysterious pull request will appear in your future.",
    "The code you seek has been in your git stash all along.",
    "Your next commit will break production in a spectacular way.",
    "A cup of coffee prevents three hours of debugging.",
    "Your merge conflicts are actually trying to tell you something.",
    "The bug isn't in your code—it's in your understanding of the requirements."
  ];
  
  const randomFortune = fortunes[Math.floor(Math.random() * fortunes.length)];
  
  res.json({ 
    message: "Your developer fortune:", 
    fortune: randomFortune,
    luckNumber: Math.floor(Math.random() * 42) + 1
  });
});

//Endpoint from Nico *
app.get('/api/quote', (req, res) => {
    const quotes = [
      "Code is like humor. When you have to explain it, it’s bad.",
      "There are only two hard things in computer science: cache invalidation and naming things.",
      "In the end, software is about people.",
      "The best way to predict the future is to invent it."
    ];
    
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    
    res.json({ 
      message: "Your developer quote:", 
      quote: randomQuote
    });
});

// New endpoint from Gilbert
app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello from summer endpoint' });
});


// Start the server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});


//Spirit animal
app.get("/api/spirit-animal", (req, res) => {
  const animals = [
    "otter",
    "sloth",
    "red panda",
    "raven",
    "capybara",
    "honey badger",
    "koala",
    "octopus",
    "fox",
    "pangolin"
  ];

  const randomAnimal = animals[Math.floor(Math.random() * animals.length)];

  res.json({
    spiritAnimal: randomAnimal,
    message: `You are a ${randomAnimal}!`
  });
});

// Tucker ENDPOINT: GET /api/ping
app.get("/api/ping", function(req, res) {
  res.json({message: "pong", timestamp: new Date().toISOString() });
})