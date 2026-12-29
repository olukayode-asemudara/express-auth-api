import User from "../src/models/user.js";

describe("User Model", () => {
  it("should create a user with the provided properties", () => {
    const user = new User(1, "john", "hashedPassword123");

    expect(user.id).toBe(1);
    expect(user.username).toBe("john");
    expect(user.passwordHash).toBe("hashedPassword123");
  });

  it("should create separate user instances", () => {
    const user1 = new User(1, "john", "hash1");
    const user2 = new User(2, "jane", "hash2");

    expect(user1).not.toBe(user2);
    expect(user1.username).not.toBe(user2.username);
  });
});
