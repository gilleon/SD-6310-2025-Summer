import request from "supertest";
import app from "./app.js";
import categories from "./categories.js";
import bigHelp from "./big-help.js";

describe("/api/bighelp endpoint", () => {
  test("GET /api/bighelp returns a response and a message string", async () => {
    const res = await request(app)
      .get("/api/bighelp")
      .expect(200)
      .expect("Content-Type", /json/);

    expect(res.body).toHaveProperty("response");
    expect(res.body).toHaveProperty("message");
    expect(typeof res.body.response).toBe("string");
    expect(typeof res.body.message).toBe("string");
  });

  test("GET /api/bighelp?category=sarcasm: Returned response is one of the known sarcasm quotes", async () => {
    const res = await request(app)
      .get("/api/bighelp?category=sarcasm")
      .expect(200);

    expect(categories.sarcasm).toContain(res.body.response);
  });

  test("GET /api/bighelp?category=prophetic: Returned response is one of the known prophetic quotes", async () => {
    const res = await request(app)
      .get("/api/bighelp?category=prophetic")
      .expect(200);

    expect(categories.prophetic).toContain(res.body.response);
  });

  test("GET /api/bighelp?category=invalidCategory: Returned a random response", async () => {
    const res = await request(app)
      .get("/api/bighelp?category=notARealThing")
      .expect(200);

    // One array to rule them all
    const allResponses = Object.values(categories).flat();
    expect(allResponses).toContain(res.body.response);
  });
});
