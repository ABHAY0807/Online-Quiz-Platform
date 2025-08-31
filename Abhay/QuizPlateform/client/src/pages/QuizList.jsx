// src/pages/QuizList.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../utils/axiosInstance";

const QuizList = () => {
  const [quizzes, setQuizzes] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchQuizzes = async () => {
      try {
        const res = await axiosInstance.get("/quizzes/all");
        setQuizzes(res.data);
      } catch (err) {
        console.error("Failed to fetch quizzes", err);
      }
    };
    fetchQuizzes();
  }, []);

  return (
    <div className="max-w-3xl mx-auto mt-10 p-6 bg-gradient-to-br from-gray-900 to-gray-800 text-white rounded-xl shadow-lg">
      <h2 className="text-3xl font-bold mb-8 text-center text-pink-400 tracking-wider uppercase border-b border-pink-500 pb-3">
        📚 Available Quizzes
      </h2>

      <div className="space-y-5">
        {quizzes.map((quiz, i) => (
          <div
            key={quiz._id}
            className="flex justify-between items-center p-4 bg-gray-800 rounded-lg shadow-md border border-gray-700 hover:scale-[1.02] hover:border-pink-400 transition duration-300 ease-in-out group"
          >
            <div>
              <h3 className="text-xl font-semibold text-purple-300 group-hover:text-pink-400 transition">
                {quiz.title}
              </h3>
              <p className="text-gray-400 text-sm mt-1">
                🧠 {quiz.questions.length} Questions
              </p>
            </div>

            <button
              onClick={() => navigate(`/attempt/${quiz._id}`)}
              className="bg-blue-600 hover:bg-pink-500 px-5 py-2 text-white rounded-lg font-semibold tracking-wide shadow transition-all duration-300"
            >
              🚀 Start
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuizList;
