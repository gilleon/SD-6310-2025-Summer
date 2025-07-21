import fs from "fs";
import path from "path";

import categories from "./categories.js";
import message from "./exit-messages.js";

export default function bigHelp(app) {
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

    const exitMessage = message();

    res.json({
      response: help,
      message: exitMessage,
    });
  });

  // Serve the big-help.js file
  app.get("/big-help.js", (req, res) => {
    const filePath = path.join(process.cwd(), "big-help.js");
    fs.readFile(filePath, "utf8", (err, data) => {
      if (err) {
        console.error("Error reading big-help.js:", err);
        res.status(500).send("Internal Server Error");
      } else {
        res.type("application/javascript").send(data);
      }
    });
  });
}

// http://localhost:3000/api/bighelp
