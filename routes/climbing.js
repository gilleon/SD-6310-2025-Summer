import express from "express";
import { handleGetClimbers, handlePostClimbers } from "../climbing/climberHandler.js";

export default (db) => {
  console.log("Climbing router received db:", db ? "YES" : "NO");
  
  const router = express.Router();

  // Climber routes
  router.get('/climbers', (req, res) => {
    handleGetClimbers(db, req, res);
  });

  router.post('/climbers', (req, res) => {
    handlePostClimbers(db, req, res);
  });

  // Old hard-coded climbing-routes endpoint (keeping for now)
  router.get('/climbing-routes', (req, res) => {
    const climbingRoutes = [
      {
        id: 1,
        route_name: "Crimson Crux",
        grade: "5.9",
        route_type: "sport",
        location: "Red Rock Canyon",
        length_feet: 80,
        description: "Technical face climb with great exposure",
        first_ascent_year: 1985,
        rating: 4.2,
        created_at: "2025-06-01T00:00:00.000Z"
      },
      {
        id: 2,
        route_name: "Boulder Beast",
        grade: "V4",
        route_type: "boulder",
        location: "Joshua Tree",
        length_feet: null,
        description: "Powerful overhang problem on perfect rock",
        first_ascent_year: 1992,
        rating: 4.8,
        created_at: "2025-06-01T00:00:00.000Z"
      },
      {
        id: 3,
        route_name: "Crack Master",
        grade: "5.10c",
        route_type: "trad",
        location: "Zion National Park",
        length_feet: 120,
        description: "Classic hand crack up a vertical wall",
        first_ascent_year: 1978,
        rating: 4.5,
        created_at: "2025-06-01T00:00:00.000Z"
      },
      {
        id: 4,
        route_name: "Easy Does It",
        grade: "5.6",
        route_type: "toprope",
        location: "Local Crag",
        length_feet: 60,
        description: "Perfect beginner route with good holds",
        first_ascent_year: 1995,
        rating: 3.9,
        created_at: "2025-06-01T00:00:00.000Z"
      },
      {
        id: 5,
        route_name: "Overhang Challenge",
        grade: "5.11a",
        route_type: "sport",
        location: "Smith Rock",
        length_feet: 100,
        description: "Steep overhang requiring strong fingers",
        first_ascent_year: 1988,
        rating: 4.7,
        created_at: "2025-06-01T00:00:00.000Z"
      }
    ];

    // Handle route type filtering
    const { type } = req.query;
    if (type) {
      const filteredRoutes = climbingRoutes.filter(route => route.route_type === type);
      return res.status(200).json(filteredRoutes);
    }

    res.status(200).json(climbingRoutes);
  });

  return router;
};