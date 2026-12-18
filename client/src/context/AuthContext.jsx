import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import api from "../services/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem("agritech-user");
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });

  const [token, setToken] = useState(
    () => localStorage.getItem("agritech-token") || null
  );

  const [loading, setLoading] = useState(true);

  // Keep the API authorization header synchronized with the token.
  useEffect(() => {
    if (token) {
      api.defaults.headers.common.Authorization = `Bearer ${token}`;
    } else {
      delete api.defaults.headers.common.Authorization;
    }
  }, [token]);

  // Save authentication details.
  const saveAuth = (newToken, newUser) => {
    localStorage.setItem("agritech-token", newToken);
    localStorage.setItem("agritech-user", JSON.stringify(newUser));

    setToken(newToken);
    setUser(newUser);
  };

  // Login
  const login = async (email, password) => {
    try {
      const response = await api.post("/auth/login", {
        email,
        password,
      });

      const data = response.data.data;

    const newToken = data?.token;

    const newUser = data?.id
      ? {
          _id: data.id,
          name: data.name,
          email: data.email,
          role: data.role,
        }
  : null;

      if (!newToken || !newUser) {
        return {
          success: false,
          message: data.message || "Invalid login response from server.",
        };
      }

      saveAuth(newToken, newUser);

      return { success: true, user: newUser };
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.message ||
          error.message ||
          "Login failed. Please try again.",
      };
    }
  };

  // Register
  const register = async (
    name,
    email,
    password,
    role = "customer"
  ) => {
    try {
      const response = await api.post("/auth/register", {
        name,
        email,
        password,
        role,
      });

      const data = response.data;
      const newToken = data.token || data.data?.token;
      const newUser = data.user || data.data?.user;

      if (newToken && newUser) {
        saveAuth(newToken, newUser);
      }

      return {
        success: true,
        user: newUser || null,
        message: data.message || "Registration successful.",
      };
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.message ||
          error.message ||
          "Registration failed. Please try again.",
      };
    }
  };

  // Get current logged-in user's profile.
  const getCurrentUser = async () => {
    try {
      const response = await api.get("/auth/me");
      const data = response.data;
      const currentUser = data.user || data.data?.user || data.data || data;

      setUser(currentUser);
      localStorage.setItem("agritech-user", JSON.stringify(currentUser));

      return currentUser;
    } catch (error) {
      logout();
      return null;
    }
  };

  // Restore login session after page refresh.
  useEffect(() => {
    const restoreSession = async () => {
      const savedToken = localStorage.getItem("agritech-token");

      if (savedToken) {
        api.defaults.headers.common.Authorization = `Bearer ${savedToken}`;
        await getCurrentUser();
      }

      setLoading(false);
    };

    restoreSession();
  }, []);

  // Logout
  const logout = () => {
    localStorage.removeItem("agritech-token");
    localStorage.removeItem("agritech-user");

    delete api.defaults.headers.common.Authorization;

    setToken(null);
    setUser(null);
  };

  const value = {
    user,
    token,
    loading,
    isAuthenticated: Boolean(token && user),
    login,
    register,
    logout,
    getCurrentUser,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
};
