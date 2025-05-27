// =====================================================================
// Initial Setup
// =====================================================================
import cors from "cors";
import express from "express";

const app = express();

import gameRouter from "./routes/gameroutes.js"
import gameAssetRouter from "./routes/gameassetroutes.js"
import booksRouter from "./routes/books.js"
import categories from "./categories.js";

app.use(express.json());

// Allow any website to access this API
let corsOptions = {
  origin: "*",
};
app.use(cors(corsOptions));

// Route for the root endpoint
app.get("/", (req, res) => {
  res.send("Hello, World!");
});

// =====================================================================
// Endpoints:
// =====================================================================

// =====================================================================
// Route to confirm tea pot
app.get("/confirm-teapot", (req, res) => {
  res.status(418).json({ message: "You are in fact, a tea-pot" });
});

app.get("/users", (request, response) => {
  const users = [
    { id: 1, name: "Jane Doe" },
    { id: 2, name: "John Smith" },
  ];
  response.json(users);
});

// Antoine's Endpoints
app.use('/api/games', gameRouter)
app.use('/api/gameassets', gameAssetRouter)

//Listings Endpoint
app.get("/listings", (request, response) => {
  const listings = [
    {
      id: 1,
      title: "Mountain Bike",
      price: "$120",
      description: "Great for trails and rugged terrain.",
    },
    {
      id: 2,
      title: "Kayak Rental",
      price: "$40",
      description: "Single-person kayak for day-long river adventures.",
    },
    {
      id: 3,
      title: "Tent - 2 Person",
      price: "$25",
      description: "Lightweight and easy to set up.",
    },
    {
      id: 4,
      title: "Snowboard",
      price: "$50",
      description:
        "All-mountain board suitable for beginners and intermediates.",
    },
    {
      id: 5,
      title: "Climbing Gear Set",
      price: "$75",
      description: "Includes harness, shoes, and chalk bag.",
    },
    {
      id: 6,
      title: "Camping Stove",
      price: "$15",
      description: "Portable gas stove with adjustable flame.",
    },
    {
      id: 7,
      title: "Fishing Rod",
      price: "$18",
      description: "Telescoping rod perfect for lake or river fishing.",
    },
    {
      id: 8,
      title: "Stand-Up Paddleboard",
      price: "$60",
      description: "Stable and beginner-friendly.",
    },
    {
      id: 9,
      title: "Backpacking Pack",
      price: "$35",
      description: "60L pack with hydration sleeve and rain cover.",
    },
    {
      id: 10,
      title: "Hiking Poles",
      price: "$12",
      description: "Collapsible poles with adjustable height.",
    },
  ];
  response.json(listings);
});

// =====================================================================
// New endpoint from Stephen
app.get("/api/status", (req, res) => {
  res.json({ status: "active", timestamp: new Date().toISOString() });
});

// =====================================================================
// Endpoint from Lora
app.get("/api/fortune-cookie", (req, res) => {
  const fortunes = [
    "You will debug on the first try today... just kidding.",
    "A mysterious pull request will appear in your future.",
    "The code you seek has been in your git stash all along.",
    "Your next commit will break production in a spectacular way.",
    "A cup of coffee prevents three hours of debugging.",
    "Your merge conflicts are actually trying to tell you something.",
    "The bug isn't in your code—it's in your understanding of the requirements.",
  ];

  const randomFortune = fortunes[Math.floor(Math.random() * fortunes.length)];

  res.json({
    message: "Your developer fortune:",
    fortune: randomFortune,
    luckNumber: Math.floor(Math.random() * 42) + 1,
  });
});

// =====================================================================
//Endpoint from Nico *
app.get("/api/quote", (req, res) => {
  const quotes = [
    "Code is like humor. When you have to explain it, it’s bad.",
    "There are only two hard things in computer science: cache invalidation and naming things.",
    "In the end, software is about people.",
    "The best way to predict the future is to invent it.",
    "Simplicity is the soul of efficiency.",
  ];

  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

  res.json({
    message: "Random Dev quote:",
    quote: randomQuote,
  });
});


// =====================================================================
// New endpoint from Ike
app.get("/api/trivia", async (req, res) => {
  // Set initial status to 200 
  let status = 200;
  let data = {}; // Empty data for JSON res

  try {
    // Get number of questions from query if exists
    const { numberOfQuestion } = req.query;
    // Parse query if invalid or non existent assume 10
    const amount = parseInt(numberOfQuestion) > 0 ? parseInt(numberOfQuestion) : 10;
    // Create API string
    const API = `https://opentdb.com/api.php?amount=${amount}`;

    // fetch API data
    const triviaResponse = await fetch(API);
    // Parse to JSON
    const triviaData = await triviaResponse.json();
    // Check if status code from API is not success
    if(triviaData.response_code != 0) {
      // throw error with repsonse code
      throw new Error(triviaData.response_code)
    }
    // Success
    data.message = "Trivia Retrieved"; // SUCCESS Message
    data.questions = triviaData.results; // Questions from response
  } catch(error) {
    // Check error message
    // Response codes in the cases, default is unknown error
    switch(error.message) {
      case "1":
        data.message = "No Results";
        status = 500;
        break;
      case "2":
        data.message = "Invalid Parameter";
        status = 500;
        break;
      case "3":
        data.message = "Token Not Found";
        status = 412;
        break;
      case "4":
        data.message = "No Session";
        status = 412;
        break;
      case "5":
        data.message = "Rate Limit";
        status = 429;
        res.set('Retry-After', '5'); 
        break;
      default:
        data.message = "An Unknown Error Occured";
        status = 500;
        break;
    }
  }
  // Return status with data object
  return res.status(status).json(data);
});



// =====================================================================
// New endpoint from Gilbert
app.get("/api/hello", (req, res) => {
  res.json({ message: "Hello from summer endpoint" });
});

// =====================================================================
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
    "pangolin",
  ];

  const randomAnimal = animals[Math.floor(Math.random() * animals.length)];

  res.json({
    spiritAnimal: randomAnimal,
    message: `You are a ${randomAnimal}!`,
  });
});

// =====================================================================
// Endpoint Alannah
app.get("/api/bighelp", (req, res) => {
  // Get selected category
  const { category } = req.query;

  let selectedCategory;

  if (category && categories[category]) {
    selectedCategory = categories[category];
  } else {
    // Random category
    const allCategories = Object.values(categories);
    selectedCategory = allCategories[Math.floor(Math.random() * allCategories.length)];
  }

  const help = selectedCategory[Math.floor(Math.random() * selectedCategory.length)];

  const exitMessages = [
    "The orb has spoken.",
    "May the bugs be ever in your favor.",
    "That’s what the vibes say, anyway.",
    "Response generated. Interpret wisely.",
    "Caution: emotional side effects may apply.",
  ];

  const message = exitMessages[Math.floor(Math.random() * exitMessages.length)];

  res.json({
    response: help,
    message,
  });

});

// Stephen's Random Color Endpoint
app.get("/api/color", (req, res) => {
  const colors = [
    "#FF6B35", "#007BA7", "#228B22", "#6A0DAD", 
    "#FF1493", "#F7931E", "#40E0D0", "#32CD32"
  ];

  const randomColor = colors[Math.floor(Math.random() * colors.length)];

  res.json({ color: randomColor });
});

// =====================================================================
// Book recommendation endpoint
// =====================================================================

app.use("/api/books", booksRouter);



// =============================================================================================
// =============================================================================================
// =============================================================================================

// GET /api/climbing-routes
router.get('/climbing-routes', (req, res) => {
  const climbingRoutes = [
    {
      id: 1,
      name: "Crimson Chrysalis",
      grade: "5.8",
      type: "sport",
      location: "Garden of the Gods, Colorado",
      description: "A fun beginner route with great holds",
      length: "60 feet",
      bolts: 8,
      difficulty: "beginner",
      rating: 4.2,
      totalRatings: 15
    },
    {
      id: 2,
      name: "Thunder Crack",
      grade: "5.10a",
      type: "trad",
      location: "Joshua Tree, California",
      description: "Classic crack climb requiring good technique",
      length: "80 feet",
      bolts: 0,
      difficulty: "intermediate",
      rating: 4.5,
      totalRatings: 23
    },
    {
      id: 3,
      name: "Easy Does It",
      grade: "5.6",
      type: "toprope",
      location: "Red Rocks, Nevada",
      description: "Perfect for beginners learning the basics",
      length: "40 feet",
      bolts: 0,
      difficulty: "beginner",
      rating: 3.8,
      totalRatings: 8
    },
    {
      id: 4,
      name: "Vertical Limit",
      grade: "5.11c",
      type: "sport",
      location: "Smith Rock, Oregon",
      description: "Challenging overhang with dynamic moves",
      length: "100 feet",
      bolts: 12,
      difficulty: "advanced",
      rating: 4.7,
      totalRatings: 31
    },
    {
      id: 5,
      name: "Moonlight Buttress",
      grade: "5.9",
      type: "trad",
      location: "Zion National Park, Utah",
      description: "Multi-pitch adventure with stunning views",
      length: "1200 feet",
      bolts: 3,
      difficulty: "intermediate",
      rating: 4.9,
      totalRatings: 45
    }
  ];

  res.status(200).json(climbingRoutes);
});


export default app;






// Tucker Endpoint: Here are the Jokes!!
app.get("/api/joke", (req, res) => {
  const jokes = [
    "Why do programmers prefer dark mode? Because light attracts bugs!",
    "How many programmers does it take to change a light bulb? None, that's a hardware problem.",
    "Why do Java developers wear glasses? Because they can't C#!",
    "What's a programmer's favorite hangout place? Foo Bar.",
    "Why did the programmer quit his job? He didn't get arrays.",
    "How do you comfort a JavaScript bug? You console it.",
    "Why do programmers hate nature? It has too many bugs.",
    "What do you call a programmer from Finland? Nerdic.",
    "Why did the developer go broke? Because he used up all his cache.",
    "What's the object-oriented way to become wealthy? Inheritance."
  ];

  const randomJoke = jokes[Math.floor(Math.random() * jokes.length)];

  res.json({
    joke: randomJoke,
    category: "programming",
    timestamp: new Date().toISOString()
  });
});