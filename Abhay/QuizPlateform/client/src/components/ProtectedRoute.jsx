import { Navigate, Outlet, useNavigate } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import axios from "axios";
import axiosInstance from "../utils/axiosInstance";
import { AuthProvider, useAuth } from "../context/AuthContext";

const ProtectedRoute = () => {
  const {user}=useAuth()// null = loading, true = authenticated, false = not
  const navigate=useNavigate()
  const isLogdein=localStorage.getItem("token")



  try {
    
    if (user === null) return <p>Checking authentication...</p>;
  } catch (error) {
    alert("login again!")
  }
  return user ? <Outlet /> : <Navigate to="/login" />;
};

export default ProtectedRoute;
