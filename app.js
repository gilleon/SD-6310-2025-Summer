import cors from "cors";
import express from "express";
import { userService } from "./endpoints/userService.js";
import { getListings } from "./data/listingsService.js";
import tileTypeRouter from "./endpoints/routes/tileTypeRoutes.js";
import gameRouter from "./endpoints/routes/gameRoutes.js";
import boardRouter from "./endpoints/routes/boardRoutes.js";
import factionRouter from "./endpoints/routes/factionRoutes.js";
import booksRouter from "./endpoints/routes/book-journal/books.js";
import readersRouter from "./endpoints/routes/book-journal/readers.js";
import reviewsRouter from "./endpoints/routes/book-journal/reviews.js";
import categories from "./data/categories.js";
import climbingRouter from "./endpoints/routes/climbing.js";
import quotes from "./endpoints/routes/quotes.js";
import setupDatabase from "./sql/ToServer/dbSetup.js";
import createGearHandlers from "./endpoints/gear/gearHandler.js";

import adrouter from "./endpoints/routes/ads.js"

import createLeaseRoutes from './endpoints/routes/leases.routes.js';


import petsRouter from "./endpoints/routes/pets.js";
import appointmentsRouter from "./endpoints/routes/appointments.js";
import leadRouter from "./endpoints/routes/leadRoutes.js";
import propertyRouter from "./endpoints/routes/propertyRoutes.js";

import { handleGetMovies, handlePostMovies } from "./endpoints/movies/movieHandler.js";
import createBikeRoutes from './endpoints/routes/bikes.routes.js';

import taskRoutes from './endpoints/routes/tasks.js';
import userRoutes from './endpoints/routes/users.js';
import holidayRouter from './endpoints/routes/holiday-app.js';

const db = setupDatabase();
const {
    handleGetGear,
    handlePostGear,
    handleGetGearBookings,
    handlePostGearBookings,
    handleDeleteGear,
    handleDeleteGearBookings,
    handlePatchGear,
    handlePatchGearBookings,
    handleGetOneGear,
    handleGetOneGearBooking,
    handlePutGearBooking,
    handlePutGear,
    handleGetGearUsers,
    handleGetOneGearUser,
    handlePostGearUser,
    handleDeleteGearUser,
    handlePutGearUser,
    handlePatchGearUser
  } = createGearHandlers(db);

//  alannah ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
import groceryRouter from './endpoints/ai-endpoints/grocery_endpoints.js';
import recipeRouter  from './endpoints/ai-endpoints/recipe_endpoints.js';
import fridgeRouter from "./endpoints/ai-endpoints/fridge_endpoints.js";
import rdb from './endpoints/ai-endpoints/rdb_connect.js';

const app = express();
app.use(express.json());

let corsOptions = {
  origin: "*",
};
app.use(cors(corsOptions));


app.use('/api/bikes', createBikeRoutes(db));
app.use('/api/leases', createLeaseRoutes(db));

// alannah ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
groceryRouter(app, rdb);
recipeRouter(app, rdb);
fridgeRouter(app, rdb);


app.get("/", (req, res) => {
  res.send("Hello, World!");
});

app.get('/movies', async (req, res) => {
  handleGetMovies(db, req, res);
})

app.post('/movies', async (req, res) => {
  handlePostMovies(db, req, res);
})



app.get('/gear', handleGetGear);
app.get('/gear/:id', handleGetOneGear);
app.post('/gear', handlePostGear);
app.delete('/gear/:id', handleDeleteGear);
app.patch('/gear/:id',handlePatchGear);
app.put('/gear/:id',handlePutGear);

app.get('/gearBookings', handleGetGearBookings);
app.get('/gearBookings/:id', handleGetOneGearBooking);
app.post('/gearBookings', handlePostGearBookings);
app.delete('/gearBookings/:id', handleDeleteGearBookings);
app.patch('/gearBookings/:id',handlePatchGearBookings);
app.put('/gearBookings/:id',handlePutGearBooking);

app.get('/gearUsers', handleGetGearUsers);
app.get('/gearUsers/:id', handleGetOneGearUser);
app.post('/gearUsers', handlePostGearUser);
app.delete('/gearUsers/:id', handleDeleteGearUser);
app.patch('/gearUsers/:id',handlePatchGearUser);
app.put('/gearUsers/:id',handlePutGearUser);


// =====================================================================
// Endpoints:
// =====================================================================


// =====================================================================
// Route to confirm tea pot
app.get("/confirm-teapot", (req, res) => {
  res.status(418).json({ message: "You are in fact, a tea-pot" });
});

app.get("/users", async (request, response) => {
  try {
    let { role } = request.query;
    let users = await userService.getUsers();
    if (role && role.trim() !== "") {
      users = users.filter((user) => user.role === role);
    }
    response.json(users);
  } catch (error) {
    response.status(500).json({ error: "Server error :/" });
  }
});

app.get("/users/count", async (request, response) => {
  const users = await userService.getUsers();
  response.status(200).json({ count: users.length });
});

app.use("/api/tile-types", tileTypeRouter(db));
app.use("/api/games", gameRouter(db));
app.use("/api/boards", boardRouter(db));
app.use("/api/factions", factionRouter(db));

app.use("/api/pets", petsRouter(db));
app.use("/api/appointments", appointmentsRouter(db));

//Listings Endpoint
app.get("/listings", (request, response) => {
  const listings = getListings();
  response.json(listings);
});

app.use("/api/leads", leadRouter);
app.use("/api/properties", propertyRouter);

// =====================================================================
// New endpoint from Stephen
app.get("/api/status", (req, res) => {
  res.json({ status: "active", timestamp: new Date().toISOString() });
});

// =====================================================================
// Endpoints from Lora
app.use("/api", climbingRouter(db));
app.use("/api", holidayRouter(db));
// =====================================================================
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
app.use("/api", quotes);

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
    const amount =
      parseInt(numberOfQuestion) > 0 ? parseInt(numberOfQuestion) : 10;
    // Create API string
    const API = `https://opentdb.com/api.php?amount=${amount}`;

    // fetch API data
    const triviaResponse = await fetch(API);
    // Parse to JSON
    const triviaData = await triviaResponse.json();
    // Check if status code from API is not success
    if (triviaData.response_code != 0) {
      // throw error with repsonse code
      throw new Error(triviaData.response_code);
    }
    // Success
    data.message = "Trivia Retrieved"; // SUCCESS Message
    data.questions = triviaData.results; // Questions from response
  } catch (error) {
    // Check error message
    // Response codes in the cases, default is unknown error
    switch (error.message) {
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
        res.set("Retry-After", "5");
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
    selectedCategory =
      allCategories[Math.floor(Math.random() * allCategories.length)];
  }

  const help =
    selectedCategory[Math.floor(Math.random() * selectedCategory.length)];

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
    "#FF6B35",
    "#007BA7",
    "#228B22",
    "#6A0DAD",
    "#FF1493",
    "#F7931E",
    "#40E0D0",
    "#32CD32",
  ];

  const randomColor = colors[Math.floor(Math.random() * colors.length)];

  res.json({ color: randomColor });
});

app.post("/api/color", (req, res) => {
  res.status(405).json({ error: "Method Not Allowed" });
});

//Topher new random mood endpoint
app.get("/api/mood", (req, res) => {
  const moods = [
    "feeling like a caffeinated squirrel",
    "on a cloud made of procrastination",
    "staring into the void with purpose",
    "glitching elegantly",
    "emotionally buffering",
    "vibing between tabs",
    "running on debug mode",
    "craving validation and noodles",
  ];

  const emojis = ["😎", "🧠", "☕", "🌀", "🐢", "🤖", "🔥", "🌈", "🌪️", "💻"];

  const randomMood = moods[Math.floor(Math.random() * moods.length)];
  const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];

  res.json({
    emoji: randomEmoji,
    mood: randomMood,
  });
});

// Book recommendation endpoint
app.use("/api/books", booksRouter(db));
app.use("/api/readers", readersRouter(db));
app.use("/api/reviews", reviewsRouter(db));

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
    "What's the object-oriented way to become wealthy? Inheritance.",
  ];

  const randomJoke = jokes[Math.floor(Math.random() * jokes.length)];

  res.json({
    joke: randomJoke,
    category: "programming",
    timestamp: new Date().toISOString(),
  });
});

//topher endpoint for interface
app.get("/api/offers", (req, res) => {
  const offers = [
    {
      id: "1",
      businessName: "Glow Skincare Studio",
      service: "Facial Treatment",
      description: "A 60-minute deep-cleansing facial to rejuvenate your skin.",
      discount: 25,
    },
    {
      id: "2",
      businessName: "FitFlex Personal Training",
      service: "1-on-1 Fitness Session",
      description: "A personalized workout session with a certified trainer.",
      discount: 30,
    },
    {
      id: "3",
      businessName: "Sparkle & Shine Auto",
      service: "Full Car Detailing",
      description:
        "Interior and exterior cleaning to make your car look brand new.",
      discount: 20,
    },
    {
      id: "4",
      businessName: "CodeTutor Academy",
      service: "JavaScript Crash Course",
      description: "Beginner-friendly coding class covering JS fundamentals.",
      discount: 40,
    },
    {
      id: "5",
      businessName: "Happy Paws Grooming",
      service: "Dog Grooming Package",
      description:
        "Bath, haircut, nail trim, and ear cleaning for your furry friend.",
      discount: 15,
    },
    {
      id: "6",
      businessName: "Breathe Yoga Studio",
      service: "Intro to Yoga - 5 Class Pack",
      description:
        "Relax, stretch, and build core strength with our beginners’ series.",
      discount: 35,
    },
  ];
  res.json(offers);
});


app.get("/api/shorts-weather", (req, res) => {
  
  // get raw string & translate
  const rawTemp = req.query.temp; 
  const temperature = parseInt(rawTemp, 10);

  if (isNaN(temperature)) {
    const recommendation = "NaN"
    return res
      .status(400)
      .json({ 
        temperature:rawTemp, 
        recommendation
      });
  }

  let recommendation = "No shorts recommendation for this temperature.";

  if ( temperature >= 90 ) {
    recommendation = "Short everything! Sunscreen, shade, and an ice bath are definitely in order."
  } else if ( temperature >= 75 && temperature < 90 ) {
    recommendation = "It is definitely shorts weather! Short pants and short sleeves are recommended, as is a hat."
  } else if ( temperature >= 68 && temperature < 75 ) {
    recommendation = "Maybe not shorts weather... Have you considered capris and a light jacket?"
  } else if ( temperature >= 0 && temperature < 68 ) { 
    recommendation = "You would be happiest with pants I think"
  } else if ( temperature < 0 ) {
    recommendation = "May I suggest the great indoors?"
  }
  
  return res.status(200)
  .json({
    temperature,
    recommendation
  })
});


//topherendpointforads
app.use("/api", adrouter(db));


app.use('/api/tasks', taskRoutes(db));
app.use('/api/users', userRoutes(db));

app.get('/api/health', (req, res) => {
    res.json({
        message: 'TaskFlow API is running',
        timestamp: new Date().toISOString(),
        endpoints: {
            tasks: '/api/tasks',
            users: '/api/users'
        }
    });
});




//topherendpointforads
app.use("/api", adrouter(db));

export default app;