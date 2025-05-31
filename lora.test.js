import app from "./app.js";
import request from "supertest";

test("get /api/fortune-cookie returns 200", () => {
  return request(app)
    .get("/api/fortune-cookie")
    .expect(200)
    .expect((response) => {
      expect(typeof response.body.luckNumber).toBe("number");
    });
});
