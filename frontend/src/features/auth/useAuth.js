export function useAuth() {
  const token = localStorage.getItem("token");
  const isAuthenticated = !!token;

  const login = (token) => {
    localStorage.setItem("token", token);
  };

  const logout = () => {
    localStorage.removeItem("token");
  };

  return { isAuthenticated, login, logout };
}
