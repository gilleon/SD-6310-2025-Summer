import request from "supertest";

import app from "./app.js";

test("get /api/spirit-animal returns json", () => {
  return request(app)
    .get("/api/spirit-animal")
    .expect("Content-Type", /json/)
    .expect(200)
});

test("get /api/spirit-animal returns a spirit animal", () => {
  return request(app)
    .get("/api/spirit-animal")
    .expect((res) => {
      expect(res.body.spiritAnimal).toBeDefined();
    })
    .expect(200);
});