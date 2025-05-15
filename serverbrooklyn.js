const express = require("express");
const app = express();
const cors = require("cors");
app.use(cors());
//END POINT TO GET USERS

app.use(express.json());

app.get("/users", (request, response) => {
  const users = [
    { id: 1, name: "Jane Doe" },
    { id: 2, name: "John Smith" },
  ];
  response.json(users);
});

app.listen(3000, () => {
  console.log("Server running...");
});
