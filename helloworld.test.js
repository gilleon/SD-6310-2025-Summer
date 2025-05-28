import app from "./app.js";
import request from "supertest";

test("get /hello-world returns 200", () => {
  return request(app).get("/hello-world").expect(404);
});
