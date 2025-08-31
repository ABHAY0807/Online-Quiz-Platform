import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { FaTrophy, FaQuestionCircle, FaRocket } from "react-icons/fa";

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen text-white bg-gradient-to-br from-black via-gray-900 to-black p-6">
      {/* Hero Section */}
      <div className="text-center mt-12 mb-20">
        <h1 className="text-5xl md:text-6xl font-extrabold neon-blue-glow mb-4 drop-shadow-md">
          🎮 Welcome to Quiz Arena
        </h1>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
          Enter the ultimate battleground of brains. Compete, climb the leaderboard, and become the quiz master!
        </p>

        {user && localStorage.getItem("token") ? (
          <Link
            to="/dashboard"
            className="mt-8 inline-block bg-yellow-400 text-black font-bold px-8 py-3 rounded-lg hover:bg-yellow-500 transition-all text-lg shadow-lg"
          >
            🚀 Go to Dashboard
          </Link>
        ) : (
          <Link
            to="/register"
            className="mt-8 inline-block bg-blue-500 text-white font-bold px-8 py-3 rounded-lg hover:bg-blue-600 transition-all text-lg shadow-lg"
          >
            📝 Join the Battle
          </Link>
        )}
      </div>

      {/* How It Works */}
      <section className="mb-24">
        <h2 className="text-3xl font-bold text-center neon-purple-glow mb-10">⚙️ How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center max-w-6xl mx-auto">
          <div className="p-6 bg-gray-800 rounded-xl shadow-lg hover:scale-105 transform transition-all">
            <FaQuestionCircle className="text-pink-500 text-4xl mb-4 mx-auto" />
            <h3 className="text-xl font-bold mb-2">Pick a Quiz</h3>
            <p className="text-gray-400">Choose from various categories designed to challenge your knowledge.</p>
          </div>
          <div className="p-6 bg-gray-800 rounded-xl shadow-lg hover:scale-105 transform transition-all">
            <FaRocket className="text-green-400 text-4xl mb-4 mx-auto" />
            <h3 className="text-xl font-bold mb-2">Compete Fast</h3>
            <p className="text-gray-400">Answer within time to earn more points and boost your ranking.</p>
          </div>
          <div className="p-6 bg-gray-800 rounded-xl shadow-lg hover:scale-105 transform transition-all">
            <FaTrophy className="text-yellow-400 text-4xl mb-4 mx-auto" />
            <h3 className="text-xl font-bold mb-2">Climb Leaderboard</h3>
            <p className="text-gray-400">Track your score and see where you stand in the global rankings.</p>
          </div>
        </div>
      </section>

      {/* Popular Quizzes */}
      <section className="mb-24">
        <h2 className="text-3xl font-bold text-center neon-blue-glow mb-10">🔥 Popular Categories</h2>
        <div className="flex flex-wrap justify-center gap-6">
          {["General", "Science", "Sports", "Movies", "History"].map((cat, idx) => (
            <div
              key={idx}
              className="bg-gray-800 hover:bg-gray-700 text-lg px-6 py-3 rounded-full border border-pink-500 text-white transition-all shadow-md cursor-pointer"
            >
              {cat}
            </div>
          ))}
        </div>
      </section>

      {/* Leaderboard Teaser */}
      <section className="text-center mb-10">
        <h2 className="text-2xl font-bold mb-4 neon-green-glow">🏆 See Who’s Leading the Charge</h2>
        <Link
          to="/leaderboard"
          className="inline-block bg-pink-600 hover:bg-pink-700 text-white font-semibold px-6 py-2 rounded-full shadow-lg transition"
        >
          View Leaderboard
        </Link>
      </section>
    </div>
  );
};

export default Home;
