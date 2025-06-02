import app from "../app.js";
import request from "supertest";
let agent;

describe("GET /api/fortune-cookie Endpoint", () => {
  beforeAll(async () => {
    try {
      agent = request.agent(app);
    } catch(error) {    
      console.error(error);
    }
  });

  it("Should return a 200 status", async () => {
    const res = await agent.get("/api/fortune-cookie")
    expect(res.status).toBe(200);
  });

  it("Should return return a luckNumber", async () => {
    const res = await agent.get("/api/fortune-cookie");
    expect(res.body.luckNumber).toBeDefined();
    expect(typeof res.body.luckNumber).toBe("number");
  });

  it("Should return return a fortune", async () => {
    const res = await agent.get("/api/fortune-cookie");
    expect(res.body.fortune).toBeDefined();
    expect(typeof res.body.fortune).toBe("string");
  });


});