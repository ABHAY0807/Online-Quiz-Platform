import { createContext, useContext, useEffect, useState } from "react";
import axios from "../utils/axiosInstance";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // user will contain _id and username

  // Check login status when app loads
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await axios.get("/auth/verify"); // Backend route to fetch current user
        
        setUser(res.data.user); // { _id, username }
      } catch (err) {
        console.error("Auth check failed", err);
        setUser(null);
      }
    };
    checkAuth();
  }, []);

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
