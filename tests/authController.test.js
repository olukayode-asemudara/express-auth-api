import request from "supertest";
import app from "../src/app.js";
import mongoose from "mongoose";
import User from "../src/models/user.js";

beforeAll(async () => {
  await mongoose.connect("mongodb://127.0.0.1:27017/express_auth_test");
});

afterAll(async () => {
  await mongoose.disconnect();
});

beforeEach(async () => {
  await User.deleteMany({});
});

describe("POST /login", () => {
  it("should return 200 when credentials are valid", async () => {
    await request(app).post("/register").send({
      username: "john",
      password: "password123",
    });

    const response = await request(app).post("/login").send({
      username: "john",
      password: "password123",
    });

    expect(response.status).toBe(200);
    expect(response.body.message).toBe("Login successful");
    expect(response.body.token).toBeDefined();
  });

  it("should return 401 when credentials are invalid", async () => {
    await request(app).post("/register").send({
      username: "john",
      password: "password123",
    });

    const response = await request(app).post("/login").send({
      username: "john",
      password: "wrongpassword",
    });

    expect(response.status).toBe(401);
    expect(response.body.message).toBe("Invalid credentials");
  });

  describe("POST /register", () => {
    it("should return 201 when registration is successful", async () => {
      const response = await request(app).post("/register").send({
        username: "john",
        password: "password123",
      });

      expect(response.status).toBe(201);
      expect(response.body.message).toBe("User registered successfully");
    });
  });

  it("should return 400 when username is missing", async () => {
    const response = await request(app).post("/register").send({
      username: "",
      password: "password123",
    });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Registration failed");
  });

  it("should return 400 when password is missing", async () => {
    const response = await request(app).post("/register").send({
      username: "john",
      password: "",
    });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Registration failed");
  });

  describe("POST /logout", () => {
    it("should return 200 when logout is successful", async () => {
      const response = await request(app).post("/logout");

      expect(response.status).toBe(200);
      expect(response.body).toBe(true);
    });
  });
});

describe("GET /profile", () => {
  it("should return 401 when no token is provided", async () => {
    const response = await request(app).get("/profile");

    expect(response.status).toBe(401);
    expect(response.body.message).toBe("Access denied. No token provided.");
  });

  it("should return 200 when a valid token is provided", async () => {
    await request(app).post("/register").send({
      username: "john",
      password: "password123",
    });

    const loginResponse = await request(app).post("/login").send({
      username: "john",
      password: "password123",
    });

    const token = loginResponse.body.token;

    const response = await request(app)
      .get("/profile")
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body.message).toBe("Profile retrieved successfully");
    expect(response.body.user.username).toBe("john");
  });

  it("should return 401 when an invalid token is provided", async () => {
    const response = await request(app)
      .get("/profile")
      .set("Authorization", "Bearer invalid.token.here");

    expect(response.status).toBe(401);
    expect(response.body.message).toBe("Invalid or expired token.");
  });
});
