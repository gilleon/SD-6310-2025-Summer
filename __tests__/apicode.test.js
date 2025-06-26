import request from "supertest";
import app from "../app.js";
import { userService } from "../userService.js";
import jest from "jest-mock";

describe("GET /users", () => {
  it("should return all users", async () => {
    jest.spyOn(userService, "getUsers").mockResolvedValue([
      { id: 1, role: "customer" },
      { id: 2, role: "admin" },
    ]);
    const response = await request(app).get("/users");

    expect(response.status).toBe(200);
    expect(response.body.length).toBe(2);
  });
  it("return empty array if no role matched", async () => {
    jest.spyOn(userService, "getUsers").mockResolvedValue([
      { id: 1, role: "customer" },
      { id: 2, role: "admin" },
    ]);
    const response = await request(app).get("/users?role=manager");

    expect(response.status).toBe(200);
    expect(response.body).toEqual([]);
  });
  it("return users with empty role", async () => {
    jest.spyOn(userService, "getUsers").mockResolvedValue([
      { id: 1, role: "customer" },
      { id: 2, role: "admin" },
    ]);
    const response = await request(app).get("/users?role=");

    expect(response.status).toBe(200);
    expect(response.body.length).toBe(2);
  });
  it("handle API err", async () => {
    jest.spyOn(userService, "getUsers").mockRejectedValue(new Error("DB ERR"));
    const response = await request(app).get("/users");

    expect(response.status).toBe(500);
    expect(response.body.error).toEqual("Server error :/");
  });
});

describe("GET /users/count with mock", () => {
  it("should return mocked user count", async () => {
    jest
      .spyOn(userService, "getUsers")
      .mockResolvedValue([{ id: 1 }, { id: 2 }, { id: 3 }]);

    const response = await request(app).get("/users/count");

    expect(response.status).toBe(200);
    expect(response.body.count).toBe(3);
    userService.getUsers.mockRestore();
  });
});

describe("GET /users/count", () => {
  test("return number of users", async () => {
    const response = await request(app).get("/users/count");
    expect(response.statusCode).toBe(200);
    expect(response.body).toHaveProperty("count");
    expect(typeof response.body.count).toBe("number");
  });
});

// describe("GET /users", () => {
//   test("returns 200", () => {
//     return request(app).get("/users").expect(200);
//   });
//   test("each user has a name and id", async () => {
//     const response = await request(app).get("/users");
//     for (const user of response.body) {
//       expect(user).toHaveProperty("id");
//       expect(user).toHaveProperty("name");
//     }
//   });
// });

// describe("GET /listings", () => {
//   test("returns 200", () => {
//     return request(app).get("/listings").expect(200);
//   });

//   test("each user has required fields", async () => {
//     const response = await request(app).get("/listings");
//     for (const item of response.body) {
//       expect(item).toHaveProperty("id");
//       expect(item).toHaveProperty("title");
//       expect(item).toHaveProperty("price");
//       expect(item).toHaveProperty("description");
//     }
//   });
//   test("each listing has correct data types", async () => {
//     const response = await request(app).get("/listings");
//     for (const item of response.body) {
//       expect(typeof item.id).toBe("number");
//       expect(typeof item.title).toBe("string");
//       expect(typeof item.price).toBe("string");
//       expect(typeof item.description).toBe("string");
//     }
//   });
// });
