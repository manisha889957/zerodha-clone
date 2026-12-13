import { FRONTEND_URL } from "./config";

const KEY = "zerodha_token";

// Called once on load: picks up ?token=... sent by the login/signup page
export function initAuth() {
  try {
    const params = new URLSearchParams(window.location.search);
    const t = params.get("token");
    if (t) {
      localStorage.setItem(KEY, t);
      window.history.replaceState({}, "", window.location.pathname);
    }
    return localStorage.getItem(KEY);
  } catch (e) {
    return null;
  }
}

export const getToken = () => {
  try {
    return localStorage.getItem(KEY);
  } catch (e) {
    return null;
  }
};

export const authHeader = () => ({ headers: { Authorization: `Bearer ${getToken()}` } });

export function logout() {
  try {
    localStorage.removeItem(KEY);
  } catch (e) {}
  window.location.href = `${FRONTEND_URL}/login`;
}

export function redirectToLogin() {
  window.location.href = `${FRONTEND_URL}/login`;
}