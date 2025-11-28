const request = require("supertest");
const app = require("../server");
const db = require("../config/database");

describe("Task Management API", () => {
  let employeeId;
  let taskId;

  beforeAll((done) => {
    // Clear and setup test data
    db.serialize(() => {
      db.run("DELETE FROM tasks");
      db.run("DELETE FROM employees");
      done();
    });
  });

  afterAll((done) => {
    db.close((err) => {
      if (err) {
        console.error(err.message);
      }
      console.log("Closed the database connection.");
      done();
    });
  });

  describe("Employees API", () => {
    test("POST /employees - should create a new employee", async () => {
      const response = await request(app)
        .post("/employees")
        .send({
          name: "John Doe",
          role: "Developer",
          email: "john.doe@company.com",
        })
        .expect(201);

      expect(response.body).toHaveProperty("id");
      expect(response.body.name).toBe("John Doe");
      expect(response.body.role).toBe("Developer");
      expect(response.body.email).toBe("john.doe@company.com");

      employeeId = response.body.id;
    });

    test("POST /employees - should reject duplicate email", async () => {
      await request(app)
        .post("/employees")
        .send({
          name: "Jane Doe",
          role: "Designer",
          email: "john.doe@company.com",
        })
        .expect(409);
    });

    test("GET /employees - should return all employees", async () => {
      const response = await request(app).get("/employees").expect(200);

      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBeGreaterThan(0);
    });
  });

  describe("Tasks API", () => {
    test("POST /tasks - should create a new task", async () => {
      const response = await request(app)
        .post("/tasks")
        .send({
          title: "Build API",
          description: "Create RESTful API for task management",
          status: "In Progress",
          employeeId: employeeId,
        })
        .expect(201);

      expect(response.body).toHaveProperty("id");
      expect(response.body.title).toBe("Build API");
      expect(response.body.status).toBe("In Progress");

      taskId = response.body.id;
    });

    test("GET /tasks - should return all tasks", async () => {
      const response = await request(app).get("/tasks").expect(200);

      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBeGreaterThan(0);
    });

    test("GET /tasks/:id - should return a specific task", async () => {
      const response = await request(app).get(`/tasks/${taskId}`).expect(200);

      expect(response.body.id).toBe(taskId);
      expect(response.body.title).toBe("Build API");
    });

    test("PUT /tasks/:id - should update a task", async () => {
      const response = await request(app)
        .put(`/tasks/${taskId}`)
        .send({
          title: "Build API - Updated",
          status: "Completed",
        })
        .expect(200);

      expect(response.body.title).toBe("Build API - Updated");
      expect(response.body.status).toBe("Completed");
    });

    test("DELETE /tasks/:id - should delete a task", async () => {
      await request(app).delete(`/tasks/${taskId}`).expect(200);
    });
  });
});
