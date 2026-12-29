class UserRepository {
  users = [];

  save(user) {
    this.users.push(user);
    return user;
  }

  findByUsername(username) {
    return this.users.find((user) => user.username === username);
  }
}

export default UserRepository;
