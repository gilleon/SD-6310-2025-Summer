import { getUsers } from "./users/users.js";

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
