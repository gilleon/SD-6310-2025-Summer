import app from "../app.js";
import request from "supertest";

describe("/api/users endpoints", () => {
  test("get /api/users returns 200", () => {
    return request(app).get("/api/users").expect(200);
  });

  test("get /api/users returns json", () => {
    return request(app).get("/api/users").expect("Content-Type", /json/);
  });

  test("get /api/users returns a list of users", () => {
    return request(app)
      .get("/api/users")
      .expect((res) => {
        expect(res.body.users).toBeDefined();
        expect(Array.isArray(res.body.users)).toBe(true);
        if (res.body.users.length > 0) {
          expect(res.body.users[0].id).toBeDefined();
        }
      });
  });

  test("legacy /users endpoint works for backward compatibility", () => {
    return request(app).get("/users").expect(200);
  });
});
