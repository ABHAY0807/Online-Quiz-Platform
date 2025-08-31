import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white py-10 px-6">
      <h2 className="text-4xl font-extrabold mb-10 text-center animate-pulse tracking-wide">
        Welcome, {user?.username || "Player"} 🎮
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <Link
          to="/quizzes"
          className="group relative bg-gradient-to-r from-purple-700 to-indigo-700 rounded-2xl p-6 shadow-lg transform hover:scale-105 transition duration-300 hover:shadow-indigo-500/50"
        >
          <div className="absolute top-2 right-2 text-xs bg-white text-black px-2 py-1 rounded-full font-bold">🔥 Hot</div>
          <h3 className="text-2xl font-semibold mb-2 group-hover:underline">
            Take a Quiz
          </h3>
          <p className="text-gray-200">Browse and attempt quizzes to earn points</p>
        </Link>

        <Link
          to="/create-quiz"
          className="group relative bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl p-6 shadow-lg transform hover:scale-105 transition duration-300 hover:shadow-emerald-500/50"
        >
          <div className="absolute top-2 right-2 text-xs bg-white text-black px-2 py-1 rounded-full font-bold">👑 Creator</div>
          <h3 className="text-2xl font-semibold mb-2 group-hover:underline">
            Create a Quiz
          </h3>
          <p className="text-gray-200">Upload questions and challenge others</p>
        </Link>

        <Link
          to="/leaderboard"
          className="group relative bg-gradient-to-r from-pink-600 to-red-600 rounded-2xl p-6 shadow-lg transform hover:scale-105 transition duration-300 hover:shadow-pink-500/50"
        >
          <div className="absolute top-2 right-2 text-xs bg-white text-black px-2 py-1 rounded-full font-bold">🏆 Rank</div>
          <h3 className="text-2xl font-semibold mb-2 group-hover:underline">
            Leaderboard
          </h3>
          <p className="text-gray-200">See top scorers and your current rank</p>
        </Link>

        <Link
          to="/settings"
          className="group relative bg-gradient-to-r from-yellow-500 to-orange-500 rounded-2xl p-6 shadow-lg transform hover:scale-105 transition duration-300 hover:shadow-yellow-500/50"
        >
          <div className="absolute top-2 right-2 text-xs bg-white text-black px-2 py-1 rounded-full font-bold">⚙️ Settings</div>
          <h3 className="text-2xl font-semibold mb-2 group-hover:underline">
            Settings
          </h3>
          <p className="text-gray-200">Customize your profile and preferences</p>
        </Link>
      </div>
    </div>
  );
}

export default Dashboard;
