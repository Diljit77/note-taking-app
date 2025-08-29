import { createContext, useEffect, useState} from "react";
import type { ReactNode } from "react";
import type { User } from "../types/d";
import api from "../utils/Api";


type AuthContextType = {
  user: User | null;
  setUser: (u: User | null) => void;
  loginWithToken: () => Promise<void>;
  logout: () => void;
};

export const AuthContext = createContext<AuthContextType>({
  user: null,
  setUser: () => {},
  loginWithToken: async () => {},
  logout: () => {},
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  const loginWithToken = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;
    try {
      const { data } = await api.get("/auth/me");
      setUser(data.user);
    } catch (err) {
      console.error("token invalid", err);
      localStorage.removeItem("token");
      setUser(null);
    }
  };

  useEffect(() => {
    loginWithToken();
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, setUser, loginWithToken, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
