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
    it("should return true when username and password are provided", () => {
      const result = register("john", "password123");

      expect(result).toBe(true);
    });
  });

  describe("register with invalid credentials", () => {
    it("should return false when username is missing", () => {
      const result = register("", "password123");

      expect(result).toBe(false);
    });
  });

  it("should return false when password is missing", () => {
    const result = register("john", "");

    expect(result).toBe(false);
  });

  describe("logout", () => {
    it("should return true when logout is successful", () => {
      const result = logout();

      expect(result).toBe(true);
    });
  });
});
