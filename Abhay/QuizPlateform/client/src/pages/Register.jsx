import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import axiosInstance from "../utils/axiosInstance";

const Register = () => {
  const [formData, setFormData] = useState({ username: "", email: "", password: "" });
  const { login } = useAuth(); // optional usage after registration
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
      const response = await axiosInstance.post("/auth/register", {
        username: formData.username,
        email: formData.email,
        password: formData.password,
      });
      console.log(response);
      navigate("/login");
    } catch (err) {
      console.error("Registration failed", err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 flex items-center justify-center px-4">
      <div className="w-full max-w-md p-8 bg-gray-800 rounded-2xl shadow-2xl border-2 border-purple-700 neon-box">
        <h2 className="text-3xl font-extrabold text-center text-purple-400 mb-6 glow-header uppercase tracking-widest">
          🧙‍♂️ Register to Quest
        </h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <input
            type="text"
            name="username"
            placeholder="Username"
            className="bg-gray-900 text-white px-4 py-3 rounded-lg border border-purple-600 focus:outline-none focus:ring-2 focus:ring-purple-500 placeholder-gray-400"
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            className="bg-gray-900 text-white px-4 py-3 rounded-lg border border-purple-600 focus:outline-none focus:ring-2 focus:ring-purple-500 placeholder-gray-400"
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            className="bg-gray-900 text-white px-4 py-3 rounded-lg border border-purple-600 focus:outline-none focus:ring-2 focus:ring-purple-500 placeholder-gray-400"
            onChange={handleChange}
            required
          />
          <button
            type="submit"
            className="bg-purple-700 text-white font-bold py-3 rounded-lg hover:bg-purple-800 transition-all duration-300 shadow-md hover:scale-105 tracking-wide"
          >
            🔐 Create Account
          </button>
        </form>
        <p className="mt-6 text-sm text-gray-400 text-center">
          Already joined the arena?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-purple-300 hover:underline cursor-pointer"
          >
            Login here
          </span>
        </p>
      </div>
    </div>
  );
};

export default Register;
