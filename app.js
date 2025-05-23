// =====================================================================
// Initial Setup
// =====================================================================
import cors from "cors";
import express from "express";

const app = express();

import gameRouter from "./routes/gameroutes.js"
import gameAssetRouter from "./routes/gameassetroutes.js"
import booksRouter from "./routes/books.js"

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
  const sarcasm = [
    "Wouldn't you like to know?",
    "Yes. But can you handle the truth?",
    "How about NO? And maybe don't ask again.",
    "Great question! Now go ask someone else.",
    "Definitely probably. Or maybe probably definitely. Don't rely on that.",
    "As likely as I'm a dinosaur.",
    "The butler did it. Duh.",
    "That sounds like a question for a crystal ball.",
    "Google it.",
    "Do I look like a wizard to you?",
    "I'll see what I can do. Eventually.",
    "If it doesn't work, you probably messed it up.",
    "Have you tried turning it off and back on again?",
    "Don't count on it. I'm not guaranteeing anything.",
    "Outlook not so good. Unless you change your attitude.",
    "My sources say no, but I might be lying.",
    "You're probably just gonna get it wrong anyway, so I'll just skip that part.",
    "Why are you asking me?",
    "Just follow the blue dot. And don't ask me again.",
    "Oh no, you're wrong. I'm not answering that again.",
    "No. It's not oging to work out, and I am being sarcastic.",
  ];

  const therapy = [
    "How does that make you feel?",
    "That's interesting.",
    "Tell me more about that.",
    "What do you think that means?",
    "Hmm",
    "Where do you think that's coming from?",
    "It sounds like there's a lot going on.",
    "And how are you handling that?",
    "There's no right or wrong here.",
    "It's okay to feel that way.",
    "That must be hard.",
    "Do you notice any patterns?",
    "What would it be like if things were different?",
    "Let's just sit with that for a moment.",
    "That's something we can keep exploring.",
    "You're the expert on your own experience.",
    "Let's just... notice that.",
    "What does your inner cactus say about that?",
    "We're not trying to solve this. We're just being with it.",
    "Have you tried breathing at it?",
    "Let's hold space... for ambiguity.",
    "That's a very... human response.",
    "Can you sit with the discomfort without inviting it to move in?",
    "Mmm. Yes, we love a metaphorical spiral.",
    "What would happen if we unpack that but don't fold it yet?",
  ];

  const confuciusSay = [
    "Time moves forward, but the heart remembers sideways.",
    "The river does not rush, yet it always arrives.",
    "What you seek is often seeking the version of you that no longer seeks.",
    "Even the moon forgets it is full sometimes.",
    "A closed door is still a part of the house.",
    "When the winds change, adjust your eyebrows.",
    "The tree that bends hears more secrets.",
    "Silence often says what words can only whisper.",
    "Not all who wander are wondering why they wander.",
    "A candle loses nothing by lighting the darkness, unless it is windy.",
    "To be still is not to be silent, but to let the moment speak first.",
    "One cannot pour tea from a cup that is imagining it's already poured.",
    "The path reveals itself to those who keep walking with their eyes metaphorically open.",
    "Sometimes the answer is just a better question in disguise.",
    "Clouds may block the sun, but they also make it moody.",
    "A pebble in your shoe teaches more than a mountain under your feet.",
    "The journey of a thousand steps begins with a misplaced sock.",
    "Let go, but also hold gently -- like a slippery frog of truth.",
    "The reflection is not the water, and yet the water knows.",
    "Sometimes the detour was the map.",
    "When the spoon bends, ask if it ever truly held soup.",
    "You can only chase the wind until it remembers it was chasing you.",
    "The fruit ripens, but the basket waits in silence.",
    "Light travels fastest, except when you're not looking.",
    "A whisper lost in the canyon may still echo in the soup.",
    "Even the mirror has doubts at midnight.",
    "The owl hoots, but the mouse does not attend.",
    "You cannot hold the ocean, but you can name the puddle.",
    "Those who seek balance must first trip with intention.",
    "A cracked bell still rings -- especially at inconvenient times.",
    "Don't ask what time it is -- ask if time is even invited.",
    "To know the way is to forget the shoes entirely.",
    "Your next step may be a mataphor. Tread poetically.",
  ];

  const encouragement = [
    "You're doing better than you think.",
    "This is all part of it.",
    "You've come so far, even if it doesn't feel like it.",
    "There is no wrong way to grow.",
    "Trust that you're where you're supposed to be.",
    "You're holding a lot -- and you're still here.",
    "Whatever happens next, you'll meet it with exactly what you need.",
    "This season is teaching you something -- even if you don't know what yet.",
    "You're not behind -- you're on a path that's just yours.",
    "It's okay not to have it all figured out.",
    "Clarity comes later. Keep going anyway.",
    "You're allowed to be proud of surviving things no one else saw.",
    "Rest is productive too.",
    "You don't have to know the destination to keep walking.",
    "The you that you're becoming is already rooting for you.",
    "Your pace is still progress.",
    "Even if it's messy, you're still moving forward.",
    "You got this!",
    "YAAAS QUEEN!",
    "",
  ];

  const tech = [
    "Have you tried screaming into the void?",
    "It worked yesterday...",
    "This is a known feature.",
    "Hmm, works on my machine.",
    "Just clear your cache. That fixes everything.",
    "The bug is sentient now. Please be nice to it.",
    "Honestly, it's probably a semicolon.",
  ];

  const chaotic = [
    "Say yes, then Google it.",
    "Fight your inner demons. Or bribe them. Whichever is faster.",
    "Fake it 'til you forget you're faking it.",
    "Never understimate the power of snacks.",
    "Buy the glitter. You'll figure out why later.",
    "Ask forgiveness, not permission... unless it's legal stuff.",
  ];

  const wConfidence = [
    "You are absolutely crushing it, in some dimension.",
    "Your vibe is legally unbeatable.",
    "You contain multitudes. One of them probably knows what to do.",
    "Mistakes? No. That was jazz coding.",
    "If nothing else, your aura is immaculate.",
  ];

  const prophetic = [
    "Beware the printer on the full moon.",
    "The snacks will run out when you least expect it.",
    "Your next breakthrough comes with a side of regret.",
    "Someone is about to email you 'just checking in' -- brace yourself.",
    "Today you will remember something you forgot to do last week.",
  ];

  const wisdom = [
    "Gold is heavy, but mushrooms are free.",
    "Only fools rush into dragon caves. And heros. So, choose wisely.",
    "The forest remembers debts.",
    "Roll for insight. You'll need it.",
    "Don't trust a wizard who's too clean.",
    "Take the weird road. It has better snacks.",
    "If the sword hums, maybe don't touch it.",
    "The moon sees your secret, and she is amused.",
    "Ask the goblins nicely. They love that.",
    "Nat 1. That's okay, regroup and try again.",
    "All maps lie -- but some lie more creatively.",
    "A potion made in haste rarely goes to waste... it just mutates a bit.",
    "The tavern knows more than the king.",
    "Never duel someone who names their blade.",
    "The party may be lost, but the snacks are intact!",
    "You'll know it's the right door because it creaks ominously.",
    "The prophecy is vague on purpose. Prophets are like that.",
    "Yes, the cat is magical. No, you still cannot pet it.",
    "The coin you dropped is the price of your next lesson.",
    "Even cursed scrolls have feelings.",
    "You have a +3 charisma today. Use it wisely.",
    "It's not a trap. It's a test. The difference is paperwork.",
    "When in doubt, follow the butterflies.",
    "A dragon owes no one an explanation.",
    "If the bread sings, it's either enchanted or deeply haunted.",
    "Wanderers find what seekers overlook.",
    "The stars aren't distant -- they're just shy.",
    "A crown weighs less than a grudge.",
    "True magic? A warm cloak and someone who waits for you.",
  ];

  const categories = [
    sarcasm,
    therapy,
    confuciusSay,
    encouragement,
    tech,
    chaotic,
    wConfidence,
    prophetic,
    wisdom,
  ];

  // Get a category
  const responseArray =
    categories[Math.floor(Math.random() * categories.length)];

  // Random item
  const help = responseArray[Math.floor(Math.random() * responseArray.length)];

  res.json({
    response: help,
    message: "You're welcome :)",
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