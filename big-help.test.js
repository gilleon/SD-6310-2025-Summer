import request from "supertest";
import app from "./app.js";
import categories from "./categories.js";
import bigHelp from "./big-help.js";
import message from "./exit-messages.js";

const testCrypticSass = [
  "The orb has spoken.",
  "May the bugs be ever in your favor.",
  "That’s what the vibes say, anyway.",
  "Response generated. Interpret wisely.",
  "Caution: emotional side effects may apply.",
];

describe("/api/bighelp endpoint", () => {
  test("GET /api/bighelp returns a response and a message string", async () => {
    const res = await request(app)
      .get("/api/bighelp")
      .expect(200)
      .expect("Content-Type", /json/);

    expect(res.body).toHaveProperty("response");
    expect(res.body).toHaveProperty("message");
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

describe("/big-help.js functionality", () => {
  test("GET /big-help.js returns the big-help.js file", async () => {
    const res = await request(app)
      .get("/big-help.js")
      .expect(200)
      .expect("Content-Type", /javascript/);

    expect(res.text).toContain("export default function bigHelp(app) {");
  });
});

describe("exit-messages.js functionality", () => {
  test("message function returns a random cryptic message", () => {
    const msg = message();
    expect(testCrypticSass).toContain(msg);
  });
});
