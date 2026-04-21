import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error("Failed to parse stored user:", e);
        localStorage.removeItem("user");
      }
    }
    setLoading(false);
  }, []);

  // Demo user credentials for different roles
  const validCredentials = {
    admin: {
      email: "admin@gmail.com",
      password: "1234",
      role: "admin",
      name: "Admin User"
    },
    teacher: {
      email: "teacher@gmail.com",
      password: "1234",
      role: "teacher",
      name: "Teacher User"
    },
    student: {
      email: "student@gmail.com",
      password: "1234",
      role: "student",
      name: "Student User"
    }
  };

  const login = (email, password) => {
    // Check against valid credentials
    for (const cred of Object.values(validCredentials)) {
      if (cred.email === email && cred.password === password) {
        const userData = {
          id: `${cred.role}_${Date.now()}`,
          email: cred.email,
          role: cred.role,
          name: cred.name
        };
        setUser(userData);
        localStorage.setItem("user", JSON.stringify(userData));
        return userData;
      }
    }
    return null;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  const isAdmin = () => user?.role === "admin";
  const isTeacher = () => user?.role === "teacher";
  const isStudent = () => user?.role === "student";
  const isAuthenticated = () => !!user;

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAdmin,
        isTeacher,
        isStudent,
        isAuthenticated,
        loading,
        validCredentials
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
