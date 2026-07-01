import { createContext, useContext, useState, useEffect } from "react";

const UserContext = createContext(null);

export function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load user dari localStorage saat aplikasi dimulai
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (err) {
        console.error("Gagal memuat data user:", err);
      }
    }
    setLoading(false);
  }, []);

  function login(email, name) {
    const newUser = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      name,
      role: "customer",
      loginTime: new Date().toISOString(),
    };
    setUser(newUser);
    localStorage.setItem("user", JSON.stringify(newUser));
    return newUser;
  }

  function logout() {
    setUser(null);
    localStorage.removeItem("user");
  }

  function updateUser(newUser) {
    setUser(newUser);
    localStorage.setItem("user", JSON.stringify(newUser));
  }

  const value = {
    user,
    loading,
    login,
    logout,
    setUser: updateUser,
    isAuthenticated: !!user,
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useUser() {
  const ctx = useContext(UserContext);
  if (!ctx) {
    throw new Error("useUser harus dipakai di dalam <UserProvider>");
  }
  return ctx;
}
