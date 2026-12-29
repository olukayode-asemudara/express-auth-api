import User from "../src/models/user.js";
import UserRepository from "../src/repositories/userRepository.js";

describe("UserRepository", () => {
  describe("save", () => {
    it("should save a user", () => {
      const userRepository = new UserRepository();
      const user = new User(1, "john", "hashedPassword123");

      const result = userRepository.save(user);

      expect(result).toBe(user);
    });
  });

  describe("findByUsername", () => {
    it("should return a user when the username exists", () => {
      const userRepository = new UserRepository();
      const user = new User(1, "john", "hashedPassword123");

      userRepository.save(user);

      const result = userRepository.findByUsername("john");

      expect(result).toBe(user);
    });
  });

  it("should return undefined when the username does not exist", () => {
    const userRepository = new UserRepository();

    const result = userRepository.findByUsername("unknown");

    expect(result).toBeUndefined();
  });
});
