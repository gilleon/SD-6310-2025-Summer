import request from "supertest";
import app from "../app.js";
let agent;

describe("GET /api/spirit-animal Endpoint", () => {
  beforeAll(async () => {
    try {
        agent = request.agent(app);
    } catch(error) {    
        console.error(error);
    }
  });

  it("Should return a status of 200", async () => {
    const res = await agent.get("/api/spirit-animal");
    expect(res.status).toBe(200);
  });

  it("Should return a JSON Object", async () => {
    const res = await agent.get("/api/spirit-animal");
    expect(res.type).toBe("application/json");
  });

  it("Should return a spirit animal", async () => {
    const res = await agent.get("/api/spirit-animal");
    expect(res.body.spiritAnimal).toBeDefined();
  });
})