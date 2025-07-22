import cors from "cors";
import express from "express";
import { getListings } from "./listingsService.js";
import booksRouter from "./routes/book-journal/books.js";
import readersRouter from "./routes/book-journal/readers.js";
import reviewsRouter from "./routes/book-journal/reviews.js";
import categories from "./categories.js";
import climbingRouter from "./routes/climbing.js";
import quotes from "./routes/quotes.js";
import db from "./dbSetup.js";
import createGearHandlers from "./gear/gearHandler.js";
import adrouter from "./routes/ads.js";
import createLeaseRoutes from "./routes/leases.routes.js";
import petsRouter from "./routes/pets.js";
import appointmentsRouter from "./routes/appointments.js";
import leadRouter from "./routes/leadRoutes.js";
import propertyRouter from "./routes/propertyRoutes.js";
import { handleGetMovies, handlePostMovies } from "./movies/movieHandler.js";
import createBikeRoutes from "./routes/bikes.routes.js";
import taskRoutes from "./routes/tasks.js";
// UPDATED: Import refactored user architecture
import userRoutes from "./routes/users.js";
import { createUserService } from "./users/userFactory.js";
import holidayRouter from "./routes/holiday-app.js";
// REMOVED: Old user handlers no longer needed
// import { handleGetUsers, handleGetUsersCount } from "./users/user.js";
import groceryRouter from "./ai-endpoints/grocery_endpoints.js";
import recipeRouter from "./ai-endpoints/recipe_endpoints.js";
import fridgeRouter from "./ai-endpoints/fridge_endpoints.js";
import tripRouter from "./routes/tripRoutes.js";
import { getTrivia } from "./controllers/triviaController.js";
import leadAnalyticsRouter from "./routes/leadAnalyticsRoutes.js";
import taskStatsRouter from "./routes/taskStats.js";
import { getJokes, getValidCategories } from "./utils/jokes.js";
import triviaRouter from "./routes/triviaRoutes.js";
import { errorHandler } from "./middleware/errorHandler.js";
import bigHelp from "./big-help.js";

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
  handlePatchGearUser,
} = createGearHandlers(db);

const app = express();
app.use(express.json());

let corsOptions = {
  origin: "*",
};
app.use(cors(corsOptions));

// UPDATED: Create user service instance using dependency injection
const userService = createUserService(db);

app.use("/api/bikes", createBikeRoutes(db));
app.use("/api/leases", createLeaseRoutes(db));
app.use("/api/leads", leadAnalyticsRouter(db));

groceryRouter(app, db);
recipeRouter(app, db);
fridgeRouter(app, db);

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

app.get("/movies", async (req, res) => {
  handleGetMovies(db, req, res);
});

app.post("/movies", async (req, res) => {
  handlePostMovies(db, req, res);
});

app.get("/gear", handleGetGear);
app.get("/gear/:id", handleGetOneGear);
app.post("/gear", handlePostGear);
app.delete("/gear/:id", handleDeleteGear);
app.patch("/gear/:id", handlePatchGear);
app.put("/gear/:id", handlePutGear);

app.get("/gearBookings", handleGetGearBookings);
app.get("/gearBookings/:id", handleGetOneGearBooking);
app.post("/gearBookings", handlePostGearBookings);
app.delete("/gearBookings/:id", handleDeleteGearBookings);
app.patch("/gearBookings/:id", handlePatchGearBookings);
app.put("/gearBookings/:id", handlePutGearBooking);

app.get("/gearUsers", handleGetGearUsers);
app.get("/gearUsers/:id", handleGetOneGearUser);
app.post("/gearUsers", handlePostGearUser);
app.delete("/gearUsers/:id", handleDeleteGearUser);
app.patch("/gearUsers/:id", handlePatchGearUser);
app.put("/gearUsers/:id", handlePutGearUser);

app.get("/confirm-teapot", (req, res) => {
  res.status(418).json({ message: "You are in fact, a tea-pot" });
});

// REMOVED: Old user endpoints - now handled by the new user routes
// app.get("/users", (req, res) => handleGetUsers(db, req, res));
// app.get("/users/count", (req, res) => handleGetUsersCount(db, req, res));

// ADDED: Legacy endpoints for backward compatibility (optional)
// These maintain the old API while using the new architecture
app.get("/users", async (req, res) => {
  try {
    const users = await userService.getUsers(req.query);
    res.json(users);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Server error :/" });
  }
});

app.get("/users/count", async (req, res) => {
  try {
    const users = await userService.getUsers();
    res.status(200).json({ count: users.length });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Server error :/" });
  }
});

app.use("/api/pets", petsRouter(db));
app.use("/api/appointments", appointmentsRouter(db));

app.use("/api/trips", tripRouter(db));

app.get("/listings", (request, response) => {
  const listings = getListings();
  response.json(listings);
});

app.use("/api/leads", leadRouter);
app.use("/api/properties", propertyRouter(db));

app.get("/api/status", (req, res) => {
  res.json({ status: "active", timestamp: new Date().toISOString() });
});

app.use("/api", climbingRouter(db));
app.use("/api", holidayRouter(db));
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

app.use("/api", quotes);

app.get("/api/trivia/categories", (req, res) => {
  const categories = [
    "General Knowledge",
    "Entertainment: Books",
    "Entertainment: Film",
    "Entertainment: Music",
    "Science & Nature",
    "Geography",
    "History",
    "Sports",
  ];

  res.status(200).json({
    message: "Trivia categories retrieved successfully",
    categories: categories,
    count: categories.length,
  });
});

// =====================================================================
// New endpoint from Ike
app.get("/api/trivia", getTrivia);
app.use("/api/trivia/activities", triviaRouter(db));

app.get("/api/hello", (req, res) => {
  res.json({ message: "Hello from summer endpoint" });
});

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

bigHelp(app);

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

app.use("/api/books", booksRouter(db));
app.use("/api/readers", readersRouter(db));
app.use("/api/reviews", reviewsRouter(db));

app.get("/api/joke", (req, res) => {
  try {
    const allJokes = getJokes();
    const { category } = req.query;

    // Validate that jokes array is not empty
    if (!allJokes || allJokes.length === 0) {
      return res.status(500).json({
        error: "Internal server error",
        message: "No jokes available",
      });
    }

    let jokesToChooseFrom = allJokes;

    // If category is provided, filter jokes
    if (category) {
      const validCategories = getValidCategories();

      if (!validCategories.includes(category)) {
        return res.status(400).json({
          error: "Invalid category",
          message: `Valid categories are: ${validCategories.join(", ")}`,
        });
      }

      jokesToChooseFrom = allJokes.filter((joke) => joke.category === category);
    }

    const randomJoke =
      jokesToChooseFrom[Math.floor(Math.random() * jokesToChooseFrom.length)];

    res.json({
      joke: randomJoke.joke,
      category: randomJoke.category,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    res.status(500).json({
      error: "Internal server error",
      message: "Failed to retrieve joke",
    });
  }
});

app.get("/api/shorts-weather", (req, res) => {
  // get raw string & translate
  const rawTemp = req.query.temp;
  const temperature = parseInt(rawTemp, 10);

  if (isNaN(temperature)) {
    const recommendation = "NaN";
    return res.status(400).json({
      temperature: rawTemp,
      recommendation,
    });
  }

  let recommendation = "No shorts recommendation for this temperature.";

  if (temperature >= 90) {
    recommendation =
      "Short everything! Sunscreen, shade, and an ice bath are definitely in order.";
  } else if (temperature >= 75 && temperature < 90) {
    recommendation =
      "It is definitely shorts weather! Short pants and short sleeves are recommended, as is a hat.";
  } else if (temperature >= 68 && temperature < 75) {
    recommendation =
      "Maybe not shorts weather... Have you considered capris and a light jacket?";
  } else if (temperature >= 0 && temperature < 68) {
    recommendation = "You would be happiest with pants I think";
  } else if (temperature < 0) {
    recommendation = "May I suggest the great indoors?";
  }

  return res.status(200).json({
    temperature,
    recommendation,
  });
});

app.use("/api", adrouter(db));

app.use("/api/tasks", taskRoutes(db));
// UPDATED: Use new refactored user routes with dependency injection
app.use("/api/users", userRoutes(userService));

app.get("/api/health", (req, res) => {
  res.json({
    message: "TaskFlow API is running",
    timestamp: new Date().toISOString(),
    endpoints: {
      tasks: "/api/tasks",
      users: "/api/users",
    },
  });
});

app.use("/api/task-stats", taskStatsRouter(db));

app.use(errorHandler);

export default app;