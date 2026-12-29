import mongoose from "mongoose";
import User from "../src/models/user.js";
import { login, register, logout } from "../src/services/authService.js";
import jwt from "jsonwebtoken";

beforeAll(async () => {
  await mongoose.connect("mongodb://127.0.0.1:27017/express_auth_test");
});

afterAll(async () => {
  await mongoose.disconnect();
});

beforeEach(async () => {
  await User.deleteMany({});
});

// LOGIN
describe("login", () => {
  describe("with valid credentials", () => {
    it("should return a valid JWT when credentials are correct", async () => {
      await register("john", "password123");

      const token = await login("john", "password123");

      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      expect(decoded.username).toBe("john");
    });
  });

  describe("with invalid credentials", () => {
    it("should return false when credentials are invalid", async () => {
      const result = await login("user", "wrongpassword");

      expect(result).toBe(false);
    });
  });

  describe("with empty credentials", () => {
    it("should return false when credentials are empty", async () => {
      const result = await login("", "");

      expect(result).toBe(false);
    });
  });

  describe("with null credentials", () => {
    it("should return false when credentials are null", async () => {
      const result = await login(null, null);

      expect(result).toBe(false);
    });
  });

  describe("with undefined credentials", () => {
    it("should return false when credentials are undefined", async () => {
      const result = await login(undefined, undefined);

      expect(result).toBe(false);
    });
  });
});

// REGISTRATION
describe("register", () => {
  describe("with valid credentials", () => {
    it("should save a new user to the database", async () => {
      await register("john", "password123");

      const user = await User.findOne({ username: "john" });

      expect(user).not.toBeNull();
      expect(user.username).toBe("john");
      expect(user.passwordHash).toBeDefined();
      expect(user.passwordHash).not.toBe("password123");
    });
  });

  describe("with invalid credentials", () => {
    it("should return false when username is missing", async () => {
      const result = await register("", "password123");

      expect(result).toBe(false);
    });

    it("should return false when password is missing", async () => {
      const result = await register("john", "");

      expect(result).toBe(false);
    });
  });

  describe("with an existing username", () => {
    it("should return false when username already exists", async () => {
      await register("john", "password123");

      const result = await register("john", "anotherPassword");

      expect(result).toBe(false);
    });
  });
});

// LOGOUT
describe("logout", () => {
  it("should return true when logout is successful", () => {
    const result = logout();

    expect(result).toBe(true);
  });
});
