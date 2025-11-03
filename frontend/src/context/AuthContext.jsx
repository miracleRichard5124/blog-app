import React, { createContext, useEffect, useState, useContext } from 'react';
import axiosInstance from '../api/axiosInstance';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const AuthProvider = ({children}) => {

  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if(token){
      const storedUser = JSON.parse(localStorage.getItem("user"));
      if(storedUser) setUser(storedUser);
    }
  }, [token]);

  const register = async (formData) => {
    try{
      setLoading(true);
      const {data} = await axiosInstance.post("/api/auth/register", formData);
      setUser(data.user);
      setToken(data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      localStorage.setItem("token", data.token);

      toast.success("Registration Successful!");
      return {success: true, user: data.user};
    }catch(error){
      const message = error.response?.data?.message || "Registration failed";
      toast.error(message);
      console.error("Registration Error: ", error)
      return{
        success: false,
        message
      };
    }finally{
      setLoading(false);
    }
  };

  const login = async (formData) => {
    try{
      setLoading(true);
      const {data} = await axiosInstance.post("/api/auth/login", formData);

      setUser(data.user);
      setToken(data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      localStorage.setItem("token", data.token);

      toast.success(`Welcome back ${data.user.name || "User"}!`);
      return {success: true, user: data.user};
    }catch(error){
      const message = error.response?.data?.message || "Login Failed";
      return{
        success: false,
        message
      };
    }finally{
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setToken("");
    localStorage.clear();
    toast.success("Logged out successfully");
  }

  return (
    <AuthContext.Provider value={{user, token, register, login, loading, logout}}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuthContext = () => useContext(AuthContext);
