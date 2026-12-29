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

import { login, register, logout } from "../src/services/authService.js";

describe("login with valid credentials", () => {
  it("should return true when credentials are valid", () => {
    const result = login("admin", "password");

    expect(result).toBe(true);
  });
});

describe("login with invalid credentials", () => {
  it("should return false when credentials are invalid", () => {
    const result = login("user", "wrongpassword");

    expect(result).toBe(false);
  });

  describe("login with empty credentials", () => {
    it("should return false when credentials are empty", () => {
      const result = login("", "");

      expect(result).toBe(false);
    });
  });

  describe("login with null credentials", () => {
    it("should return false when credentials are null", () => {
      const result = login(null, null);

      expect(result).toBe(false);
    });
  });

  describe("login with undefined credentials", () => {
    it("should return false when credentials are undefined", () => {
      const result = login(undefined, undefined);

      expect(result).toBe(false);
    });
  });

  describe("register with valid credentials", () => {
    it("should save a new user to the database", async () => {
      await register("john", "password123");

      const user = await User.findOne({ username: "john" });

      expect(user).not.toBeNull();
      expect(user.username).toBe("john");
      expect(user.passwordHash).toBeDefined();
      expect(user.passwordHash).not.toBe("password123");
    });
  });

  describe("register with invalid credentials", () => {
    it("should return false when username is missing", async () => {
      const result = await register("", "password123");

      expect(result).toBe(false);
    });
  });

  it("should return false when password is missing", async () => {
    const result = await register("john", "");

    expect(result).toBe(false);
  });

  describe("logout", () => {
    it("should return true when logout is successful", () => {
      const result = logout();

      expect(result).toBe(true);
    });
  });

  it("should return false when username already exists", async () => {
    await register("john", "password123");

    const result = await register("john", "anotherPassword");

    expect(result).toBe(false);
  });
});
