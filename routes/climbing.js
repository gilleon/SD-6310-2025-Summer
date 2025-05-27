import express from "express";
const router = express.Router();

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

export default router;