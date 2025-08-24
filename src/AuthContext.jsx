import React, { createContext, useState } from "react";

// Create Context
export const AuthContext = createContext();

// Provider Component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // user object (name, email)
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const login = () => {
    // In real apps, you'd fetch this from a backend
    const sampleUser = { name: "John Doe", email: "john@example.com" };
    setUser(sampleUser);
    setIsLoggedIn(true);
  };

  const logout = () => {
    setUser(null);
    setIsLoggedIn(false);
  };

  return (
    <AuthContext.Provider value={{ user, isLoggedIn, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
