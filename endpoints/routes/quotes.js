import express from "express";
const router = express.Router();

router.get("/quote", (req, res) => {
  const quotes = [
    "Code is like humor. When you have to explain it, it's bad.",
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

export default router;