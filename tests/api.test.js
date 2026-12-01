process.env.JWT_SECRET = "day12-test-secret";

const request = require("supertest");

const mockPool = {
  query: jest.fn()
};

jest.mock("../src/db", () => mockPool);

const app = require("../src/server");
const jwt = require("jsonwebtoken");

function adminToken() {
  return jwt.sign(
    { userId: 1, role: "admin" },
    process.env.JWT_SECRET
  );
}

describe("Day 12 API Automated Tests", () => {
  beforeEach(() => mockPool.query.mockReset());

  test("API welcome endpoint returns 200", async () => {
    const res = await request(app).get("/");
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
  });

  test("Swagger documentation is accessible", async () => {
    const res = await request(app).get("/api-docs/");
    expect(res.status).toBe(200);
  });

  test("Unknown endpoint returns 404", async () => {
    const res = await request(app).get("/unknown");
    expect(res.status).toBe(404);
  });

  test("Registration rejects missing fields", async () => {
    const res = await request(app)
      .post("/api/auth/register")
      .send({ name: "Test User" });
    expect(res.status).toBe(400);
  });

  test("Registration rejects short password", async () => {
    const res = await request(app)
      .post("/api/auth/register")
      .send({
        name: "Test User",
        email: "test@example.com",
        password: "123"
      });
    expect(res.status).toBe(400);
  });

  test("Login rejects missing credentials", async () => {
    const res = await request(app)
      .post("/api/auth/login")
      .send({ email: "test@example.com" });
    expect(res.status).toBe(400);
  });

  test("Protected endpoint rejects missing token", async () => {
    const res = await request(app).get("/api/protected");
    expect(res.status).toBe(401);
  });

  test("Admin endpoint rejects missing token", async () => {
    const res = await request(app).get("/api/admin");
    expect(res.status).toBe(401);
  });

  test("Users endpoint rejects missing token", async () => {
    const res = await request(app).get("/api/users");
    expect(res.status).toBe(401);
  });

  test("Pagination rejects invalid page number", async () => {
    const res = await request(app)
      .get("/api/users?page=0&limit=10")
      .set("Authorization", `Bearer ${adminToken()}`);
    expect(res.status).toBe(400);
  });

  test("User endpoint rejects invalid ID", async () => {
    const res = await request(app)
      .get("/api/users/abc")
      .set("Authorization", `Bearer ${adminToken()}`);
    expect(res.status).toBe(400);
  });

  test("Missing user returns 404", async () => {
    mockPool.query.mockResolvedValueOnce({ rows: [] });

    const res = await request(app)
      .get("/api/users/999999")
      .set("Authorization", `Bearer ${adminToken()}`);

    expect(res.status).toBe(404);
    expect(res.body.message).toBe("User not found.");
  });

  test("Pagination returns user data successfully", async () => {
    mockPool.query
      .mockResolvedValueOnce({
        rows: [{
          user_id: 1,
          name: "Test User",
          email: "test@example.com",
          role: "user"
        }]
      })
      .mockResolvedValueOnce({
        rows: [{ count: "1" }]
      });

    const res = await request(app)
      .get("/api/users?page=1&limit=10")
      .set("Authorization", `Bearer ${adminToken()}`);

    expect(res.status).toBe(200);
    expect(res.body.pagination.total).toBe(1);
    expect(res.body.data).toHaveLength(1);
  });
});
  test("Registration rejects invalid email", async () => {
    const res = await request(app)
      .post("/api/auth/register")
      .send({
        name: "Test User",
        email: "invalid-email",
        password: "SecurePass123"
      });

    expect(res.status).toBe(400);
    expect(res.body.message).toContain("valid email");
  });
