import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { FaUserCircle } from "react-icons/fa";

const Navbar = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="bg-gradient-to-r from-[#0f172a] via-[#1e293b] to-[#0f172a] text-white shadow-md px-6 py-4 border-b border-cyan-500 shadow-cyan-500/20">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold text-cyan-400 hover:text-cyan-300 transition duration-300 drop-shadow-[0_0_6px_rgba(34,211,238,0.6)]"
        >
          ⚡ QuizPlatform
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center space-x-6 text-md">
          <Link
            to="/"
            className="text-cyan-200 hover:text-white transition duration-200 hover:drop-shadow-[0_0_6px_rgba(255,255,255,0.5)]"
          >
            Home
          </Link>

          {user && localStorage.getItem("token") ? (
            <>
              <Link
                to="/dashboard"
                className="text-cyan-200 hover:text-white transition duration-200 hover:drop-shadow-[0_0_6px_rgba(255,255,255,0.5)]"
              >
                Dashboard
              </Link>

              <div className="flex items-center space-x-3">
                <span className="flex items-center space-x-1 text-sm bg-gray-800 px-3 py-1 rounded-full border border-cyan-600 shadow-md">
                  <FaUserCircle className="text-cyan-300 text-lg" />
                  <span className="font-medium text-cyan-200">
                    {user.username}
                  </span>
                </span>
                <button
                  onClick={handleLogout}
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-1.5 rounded-md shadow-sm transition duration-200 hover:shadow-red-500/30"
                >
                  Logout
                </button>
              </div>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-cyan-200 hover:text-white transition duration-200 hover:drop-shadow-[0_0_6px_rgba(255,255,255,0.5)]"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-1.5 rounded-md transition duration-200 shadow-sm hover:shadow-cyan-500/40"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
