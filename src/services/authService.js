const login = (username, password) => {
  if (username === "admin" && password === "password") {
    return true;
  }
  return false;
};

const register = (username, password) => {
  if (username && password) {
    return true;
  }
  return false;
};

const logout = () => {
  return true;
};

export { login, register, logout };
