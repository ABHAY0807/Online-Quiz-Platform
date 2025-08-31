import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import axiosInstance from "../utils/axiosInstance";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const { setToken, setUser } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axiosInstance.post("/auth/login", {
        email: formData.email,
        password: formData.password,
      });
      if (response) {
        localStorage.setItem("token", response.data.user.token);
        navigate("/dashboard");
      } else {
        navigate("/login");
      }
    } catch (err) {
      console.error("Login failed", err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-purple-900 px-4">
      <div className="bg-gray-800 p-8 rounded-2xl shadow-2xl max-w-md w-full border border-purple-700 relative">
        {/* Glowing Ring */}
        <div className="absolute -top-4 -left-4 w-20 h-20 rounded-full border-4 border-pink-500 animate-pulse blur-lg opacity-30"></div>
        <h2 className="text-3xl font-extrabold text-white mb-6 text-center neon-text">
          ⚡ Login to Quiz Arena
        </h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            className="w-full p-3 bg-gray-900 text-white rounded-md border border-purple-600 focus:outline-none focus:ring-2 focus:ring-pink-500 transition"
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            className="w-full p-3 bg-gray-900 text-white rounded-md border border-purple-600 focus:outline-none focus:ring-2 focus:ring-pink-500 transition"
            onChange={handleChange}
            required
          />
          <button
            type="submit"
            className="w-full bg-pink-600 hover:bg-pink-700 text-white py-3 rounded-md font-semibold shadow-md transition transform hover:scale-105"
          >
            🚀 Login
          </button>
        </form>
        <p className="text-gray-400 text-sm text-center mt-6">
          New here?{" "}
          <a
            href="/register"
            className="text-pink-400 hover:text-pink-600 underline"
          >
            Register Now
          </a>
        </p>
      </div>
    </div>
  );
};

export default Login;
