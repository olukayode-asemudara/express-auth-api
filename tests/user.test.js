import User from "../src/models/user.js";

describe("User Model", () => {
  it("should create a user with the provided properties", () => {
    const user = new User({
      username: "john",
      passwordHash: "hashedPassword123",
    });

    expect(user.username).toBe("john");
    expect(user.passwordHash).toBe("hashedPassword123");
    expect(user._id).toBeDefined();
  });

  it("should require a username", async () => {
    const user = new User({
      passwordHash: "hashedPassword123",
    });

    await expect(user.validate()).rejects.toThrow();
  });

  it("should require a password hash", async () => {
    const user = new User({
      username: "john",
    });

    await expect(user.validate()).rejects.toThrow();
  });
});
