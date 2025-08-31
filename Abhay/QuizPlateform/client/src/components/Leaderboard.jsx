import React, { useEffect, useState } from "react";
import axiosInstance from "../utils/axiosInstance";

const Leaderboard = () => {
  const [leaderboardData, setLeaderboardData] = useState([]);
  const [openBreakdown, setOpenBreakdown] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const res = await axiosInstance.get("/quizzes/leaderboard");
        console.log(res.data);
        setLeaderboardData(res.data);
      } catch (error) {
        console.error("Error fetching leaderboard:", error);
      }
    };
    fetchLeaderboard();
  }, []);

  const toggleBreakdown = (username) => {
    setOpenBreakdown((prev) => (prev === username ? null : username));
  };

  const groupedData = leaderboardData.reduce((groups, entry) => {
    const quizTitle = entry.quiz.title.toLowerCase();
    if (!groups[quizTitle]) groups[quizTitle] = [];
    groups[quizTitle].push(entry);
    return groups;
  }, {});

  const filteredQuizzes = Object.keys(groupedData).filter((quiz) =>
    quiz.includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen px-6 py-10 bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] text-white">
      <h1 className="text-4xl font-extrabold text-center mb-10 text-white neon-blue-glow drop-shadow-lg">
        🏆 Quiz Leaderboard
      </h1>

      <div className="max-w-xl mx-auto mb-10">
        <input
          type="text"
          placeholder="🔍 Search quiz by title..."
          className="w-full px-4 py-3 rounded-xl bg-[#1e293b] border border-cyan-500 text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {filteredQuizzes.length === 0 ? (
        <p className="text-center text-gray-400 text-lg">No quizzes found.</p>
      ) : (
        filteredQuizzes.map((quizKey) => {
          const entries = groupedData[quizKey];
          const quizTitle = entries[0].quiz.title;

          return (
            <div key={quizTitle} className="mb-12">
              <h2 className="text-2xl font-bold mb-4 text-yellow-300 border-b border-cyan-500 pb-1">
                📚 {quizTitle}
              </h2>

              <div className="grid gap-6">
                {entries.map((entry, index) => {
                  const finalPoints = entry.score * 50;

                  return (
                    <div
                      key={entry._id}
                      className="bg-[#1e293b] border border-cyan-500 shadow-xl rounded-xl p-6 hover:scale-[1.01] transition-transform"
                    >
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                        <div>
                          <h3 className="text-xl font-bold text-cyan-300 tracking-wide">
                            👤 {entry.user.username}
                          </h3>
                        </div>

                        <div>
                          <span
                            title={`Correct: ${entry.score}/${entry.total}`}
                            className="text-2xl font-extrabold text-yellow-300 shadow-sm cursor-help"
                          >
                            {finalPoints} pts
                          </span>
                        </div>
                      </div>

                      <button
                        onClick={() => toggleBreakdown(entry._id)}
                        className="mt-3 text-sm text-cyan-300 underline hover:text-cyan-400 transition"
                      >
                        {openBreakdown === entry._id
                          ? "Hide Score Breakdown"
                          : "View Score Breakdown"}
                      </button>

                      {openBreakdown === entry._id && (
                        <div className="mt-4 bg-[#111827] text-cyan-100 p-4 rounded-lg border border-cyan-600 shadow-inner">
                          <p>
                            📊 Total Questions:{" "}
                            <span className="font-bold text-cyan-300">
                              {entry.total}
                            </span>
                          </p>
                          <p>
                            ✅ Correct Answers:{" "}
                            <span className="font-bold text-green-300">
                              {entry.score}
                            </span>
                          </p>
                          <p>
                            🧮 Points Earned:{" "}
                            <span className="font-bold text-yellow-300">
                              {finalPoints}
                            </span>
                          </p>
                          <p>
                            📅 Attempted At:{" "}
                            <span className="text-gray-400">
                              {new Date(entry.attemptedAt).toLocaleString()}
                            </span>
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })
      )}
    </div>
  );
};

export default Leaderboard;
