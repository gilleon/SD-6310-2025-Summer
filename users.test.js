import app from "./app.js";
import request from "supertest";

describe("/users endpoints", () => {


  test("get /users returns 200", () => {
    return request(app).get("/users").expect(200);
  });

  test("get /users returns json", () => {
    return request(app).get("/users").expect("Content-Type", /json/);
  });

  test("get /users returns a list of users", () => {
    return request(app)
      .get("/users")
      .expect((res) => {
        expect(Array.isArray(res.body)).toBe(true);
        expect(res.body.length).toBeGreaterThan(0);
        expect(res.body[0]).toHaveProperty("id");
        expect(typeof res.body[0].id).toBe("number");
      });
  });
});