import app from "../app.js";
import request from "supertest";

describe("hello world tests", () => {
  test("helloWorld runs", async () => {
    const response = await request(app).get("/");
    expect(response.statusCode).toBe(200);
    expect(response.body).toEqual({ message: "Hello World!" });
  });
});
