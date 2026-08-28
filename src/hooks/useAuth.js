import { useCallback, useEffect, useState } from "react";

// TEMPORARY MOCK AUTH.
// This simulates a logged-in session using localStorage only. There is no real
// authentication, no password check, and no backend call. Replace the body of
// login()/register()/logout() with Supabase Auth calls when the backend lands —
// the return shape ({ user, isAuthenticated, login, register, logout }) can stay the same.
const STORAGE_KEY = "expenseflow_mock_session";

function readSession() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function useAuth() {
  const [user, setUser] = useState(readSession);

  useEffect(() => {
    const onStorage = () => setUser(readSession());
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const login = useCallback((email) => {
    const mockUser = { name: "Amohelang", email: email || "amohelang@example.com" };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(mockUser));
    setUser(mockUser);
    return mockUser;
  }, []);

  const register = useCallback((name, email) => {
    const mockUser = { name: name || "Amohelang", email: email || "amohelang@example.com" };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(mockUser));
    setUser(mockUser);
    return mockUser;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  }, []);

  return { user, isAuthenticated: Boolean(user), login, register, logout };
}
