import api from "./api";

/**
 * Logs in with email/password. The backend sets an HTTP-only cookie
 * on success — no token handling is needed on the client.
 */
export const loginRequest = async (email, password) => {
  const response = await api.post("/auth/login", { email, password });
  return response.data;
};

/**
 * Clears the server-side auth cookie.
 */
export const logoutRequest = async () => {
  const response = await api.post("/auth/logout");
  return response.data;
};

/**
 * Returns the currently authenticated admin, or rejects with 401
 * if there is no valid session. Used on app load / route protection.
 */
export const fetchCurrentAdmin = async () => {
  const response = await api.get("/auth/me");
  return response.data;
};
