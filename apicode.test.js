import request from "supertest";
import app from "./app.js";

// Skip tests if no database connection is available (CI environment)
const skipIfNoDB = process.env.NODE_ENV === 'test' && !process.env.DATABASE_URL ? describe.skip : describe;

skipIfNoDB("GET /users (Legacy Endpoint)", () => {
  it("should return all users", async () => {
    const response = await request(app).get("/users");

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    
    if (response.body.length > 0) {
      expect(response.body[0]).toHaveProperty("id");
      expect(response.body[0]).toHaveProperty("name");
      expect(response.body[0]).toHaveProperty("email");
      expect(response.body[0]).toHaveProperty("role");
    }
  });

  it("should filter users by role", async () => {
    const response = await request(app).get("/users?role=admin");

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    
    response.body.forEach(user => {
      if (user.role) {
        expect(user.role).toBe("admin");
      }
    });
  });

  it("should return empty array for non-existent role", async () => {
    const response = await request(app).get("/users?role=nonexistent");

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  it("should handle empty role parameter", async () => {
    const response = await request(app).get("/users?role=");

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  it("should handle server errors gracefully", async () => {
    const response = await request(app).get("/users");
    
    expect([200, 500]).toContain(response.status);
    if (response.status === 500) {
      expect(response.body).toHaveProperty("error");
    }
  });
});

skipIfNoDB("GET /users/count (Legacy Endpoint)", () => {
  it("should return user count", async () => {
    const response = await request(app).get("/users/count");

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty("count");
    expect(typeof response.body.count).toBe("number");
    expect(response.body.count).toBeGreaterThanOrEqual(0);
  });

  it("should handle errors gracefully", async () => {
    const response = await request(app).get("/users/count");
    
    expect([200, 500]).toContain(response.status);
    if (response.status === 500) {
      expect(response.body).toHaveProperty("error");
    }
  });
});

skipIfNoDB("GET /api/users (New Refactored Endpoint)", () => {
  it("should return users with pagination format", async () => {
    const response = await request(app).get("/api/users");

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty("message", "Users Retrieved");
    expect(response.body).toHaveProperty("users");
    expect(response.body).toHaveProperty("pagination");
    
    expect(Array.isArray(response.body.users)).toBe(true);
    expect(response.body.pagination).toHaveProperty("total");
    expect(response.body.pagination).toHaveProperty("limit");
    expect(response.body.pagination).toHaveProperty("offset");
    expect(response.body.pagination).toHaveProperty("hasMore");
  });

  it("should handle pagination parameters", async () => {
    const response = await request(app).get("/api/users?limit=2&offset=0");

    expect(response.status).toBe(200);
    expect(response.body.pagination.limit).toBe(2);
    expect(response.body.pagination.offset).toBe(0);
  });

  it("should handle role filtering", async () => {
    const response = await request(app).get("/api/users?role=admin");

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty("users");
    
    response.body.users.forEach(user => {
      if (user.role) {
        expect(user.role).toBe("admin");
      }
    });
  });

  it("should handle search parameter", async () => {
    const response = await request(app).get("/api/users?search=test");

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty("users");
    expect(Array.isArray(response.body.users)).toBe(true);
  });
});

skipIfNoDB("POST /api/users (New Refactored Endpoint)", () => {
  let createdUserId;

  afterEach(async () => {
    if (createdUserId) {
      await request(app).delete(`/api/users/${createdUserId}`);
      createdUserId = null;
    }
  });

  it("should create a new user", async () => {
    const userData = {
      name: "Test User",
      email: `test_${Date.now()}@example.com`,
      role: "user"
    };

    const response = await request(app)
      .post("/api/users")
      .send(userData);

    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty("message", "User Created");
    expect(response.body).toHaveProperty("user");
    expect(response.body.user.name).toBe(userData.name);
    expect(response.body.user.email).toBe(userData.email);
    
    createdUserId = response.body.user.id;
  });

  it("should return 400 for missing required fields", async () => {
    const response = await request(app)
      .post("/api/users")
      .send({});

    expect(response.status).toBe(400);
    expect(response.body.message).toContain("required");
  });

  it("should return 400 for invalid email", async () => {
    const response = await request(app)
      .post("/api/users")
      .send({
        name: "Test User",
        email: "invalid-email"
      });

    expect(response.status).toBe(400);
    expect(response.body.message).toContain("email");
  });

  it("should return 400 for empty name", async () => {
    const response = await request(app)
      .post("/api/users")
      .send({
        name: "   ",
        email: "test@example.com"
      });

    expect(response.status).toBe(400);
    expect(response.body.message).toContain("empty");
  });

  it("should handle duplicate email", async () => {
    const userData = {
      name: "First User",
      email: `duplicate_${Date.now()}@example.com`,
      role: "user"
    };

    const firstResponse = await request(app)
      .post("/api/users")
      .send(userData);

    expect(firstResponse.status).toBe(201);
    createdUserId = firstResponse.body.user.id;

    const secondResponse = await request(app)
      .post("/api/users")
      .send({
        name: "Second User",
        email: userData.email,
        role: "admin"
      });

    expect(secondResponse.status).toBe(400);
    expect(secondResponse.body.message).toContain("duplicate key value violates unique constraint");
  });
});

skipIfNoDB("GET /api/users/:id (New Refactored Endpoint)", () => {
  let testUserId;

  beforeAll(async () => {
    const userData = {
      name: "Test User for ID",
      email: `test_id_${Date.now()}@example.com`,
      role: "user"
      // Add more fields if required by your UserService/DB (e.g., password: "testpass" if not nullable).
    };

    const response = await request(app)
      .post("/api/users")
      .send(userData);

    // NEW: Assert on creation to fail early if POST fails (e.g., validation/DB error).
    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty("message", "User Created");
    expect(response.body).toHaveProperty("user.id");

    // NEW: Log body for debugging if needed (remove after fixing).
    if (response.status !== 201) {
      console.log('Creation failed in beforeAll:', response.body);
    }

    testUserId = response.body.user.id;
  });

  afterAll(async () => {
    if (testUserId) {
      await request(app).delete(`/api/users/${testUserId}`);
    }
  });

  it("should return user with statistics", async () => {
    const response = await request(app).get(`/api/users/${testUserId}`);

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty("message", "User Retrieved");
    expect(response.body).toHaveProperty("user");
    expect(response.body.user).toHaveProperty("id", testUserId);
    expect(response.body.user).toHaveProperty("task_statistics");
    
    const stats = response.body.user.task_statistics;
    expect(stats).toHaveProperty("total_tasks");
    expect(stats).toHaveProperty("completed_tasks");
    expect(stats).toHaveProperty("in_progress_tasks");
    expect(stats).toHaveProperty("pending_tasks");
  });

  it("should return 400 for invalid user ID", async () => {
    const response = await request(app).get("/api/users/invalid");

    expect(response.status).toBe(400);
    expect(response.body.message).toContain("Invalid");
  });

  it("should return 400 for non-existent user", async () => {
    const response = await request(app).get("/api/users/999999");

    expect(response.status).toBe(400);
    expect(response.body.message).toContain("not found");
  });
});

skipIfNoDB("PUT /api/users/:id (New Refactored Endpoint)", () => {
  let testUserId;

  beforeEach(async () => {
    const userData = {
      name: "Test User for Update",
      email: `test_update_${Date.now()}@example.com`,
      role: "user"
      // Add more fields if required (e.g., password: "testpass").
    };

    const response = await request(app)
      .post("/api/users")
      .send(userData);

    // NEW: Assert on creation to fail early.
    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty("message", "User Created");
    expect(response.body).toHaveProperty("user.id");

    // NEW: Log for debugging.
    if (response.status !== 201) {
      console.log('Creation failed in beforeEach:', response.body);
    }

    testUserId = response.body.user.id;
  });

  afterEach(async () => {
    if (testUserId) {
      await request(app).delete(`/api/users/${testUserId}`);
    }
  });

  it("should update user successfully", async () => {
    const updateData = {
      name: "Updated User Name",
      email: `updated_${Date.now()}@example.com`,
      role: "admin"
    };

    const response = await request(app)
      .put(`/api/users/${testUserId}`)
      .send(updateData);

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty("message", "User Updated");
    expect(response.body.user.name).toBe(updateData.name);
    expect(response.body.user.email).toBe(updateData.email);
    expect(response.body.user.role).toBe(updateData.role);
  });

  it("should return 400 for invalid data", async () => {
    const response = await request(app)
      .put(`/api/users/${testUserId}`)
      .send({
        name: "",
        email: "invalid-email"
      });

    expect(response.status).toBe(400);
  });
});

skipIfNoDB("PATCH /api/users/:id (New Refactored Endpoint)", () => {
  let testUserId;

  beforeEach(async () => {
    const userData = {
      name: "Test User for Patch",
      email: `test_patch_${Date.now()}@example.com`,
      role: "user"
    };

    const response = await request(app)
      .post("/api/users")
      .send(userData);

    // NEW: Add safeguards similar to above.
    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty("user.id");

    if (response.status !== 201) {
      console.log('Creation failed in beforeEach:', response.body);
    }

    testUserId = response.body.user.id;
  });

  afterEach(async () => {
    if (testUserId) {
      await request(app).delete(`/api/users/${testUserId}`);
    }
  });

  it("should partially update user", async () => {
    const updateData = { name: "Partially Updated Name" };

    const response = await request(app)
      .patch(`/api/users/${testUserId}`)
      .send(updateData);

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty("message", "User Updated");
    expect(response.body.user.name).toBe(updateData.name);
  });

  it("should return 400 for empty update", async () => {
    const response = await request(app)
      .patch(`/api/users/${testUserId}`)
      .send({});

    expect(response.status).toBe(400);
    expect(response.body.message).toContain("fields");
  });
});

skipIfNoDB("DELETE /api/users/:id (New Refactored Endpoint)", () => {
  it("should delete user successfully", async () => {
    const userData = {
      name: "User to Delete",
      email: `delete_${Date.now()}@example.com`,
      role: "user"
    };

    const createResponse = await request(app)
      .post("/api/users")
      .send(userData);

    const userId = createResponse.body.user.id;

    // Delete the user
    const deleteResponse = await request(app)
      .delete(`/api/users/${userId}`);

    expect(deleteResponse.status).toBe(200);
    expect(deleteResponse.body).toHaveProperty("message", "User Deleted");
    expect(deleteResponse.body.user.id).toBe(userId);

    // Verify user is deleted
    const getResponse = await request(app).get(`/api/users/${userId}`);
    expect(getResponse.status).toBe(400);
  });

  it("should return 400 for invalid user ID", async () => {
    const response = await request(app).delete("/api/users/invalid");

    expect(response.status).toBe(400);
    expect(response.body.message).toContain("Invalid");
  });
});

skipIfNoDB("GET /api/users/:id/tasks (New Refactored Endpoint)", () => {
  let testUserId;

  beforeAll(async () => {
    const userData = {
      name: "User with Tasks",
      email: `tasks_${Date.now()}@example.com`,
      role: "user"
    };

    const response = await request(app)
      .post("/api/users")
      .send(userData);

    // NEW: Add safeguards.
    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty("user.id");

    if (response.status !== 201) {
      console.log('Creation failed in beforeAll:', response.body);
    }

    testUserId = response.body.user.id;
  });

  afterAll(async () => {
    if (testUserId) {
      await request(app).delete(`/api/users/${testUserId}`);
    }
  });

  it("should return user tasks", async () => {
    const response = await request(app).get(`/api/users/${testUserId}/tasks`);

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty("message", "User Tasks Retrieved");
    expect(response.body).toHaveProperty("user");
    expect(response.body).toHaveProperty("tasks");
    expect(response.body).toHaveProperty("total_tasks");
    expect(Array.isArray(response.body.tasks)).toBe(true);
  });

  it("should handle task filters", async () => {
    const response = await request(app)
      .get(`/api/users/${testUserId}/tasks?task_status=completed&priority=high`);

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty("tasks");
  });
});