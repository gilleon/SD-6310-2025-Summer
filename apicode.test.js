import request from "supertest";
import app from "./app.js";

describe("GET /users", () => {
  test("returns 200", () => {
    return request(app).get("/users").expect(200);
  });

  test("returns the correct array", async () => {
    const response = await request(app).get("/users");
    expect(response.body).toEqual([
      { id: 1, name: "Jane Doe" },
      { id: 2, name: "John Smith" },
    ]);
  });

  test("each user has a name and id", async () => {
    const response = await request(app).get("/users");
    for (const user of response.body) {
      expect(user).toHaveProperty("id");
      expect(user).toHaveProperty("name");
    }
  });
});
