import { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axiosInstance from "../utils/axiosInstance";

const QuizAttempt = () => {
  const { quizId } = useParams();
  const navigate = useNavigate();
  const [quiz, setQuiz] = useState(null);
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);

  const [timer, setTimer] = useState(30); // 30 seconds per question
  const timerRef = useRef(null);

  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        const res = await axiosInstance.get(`/quizzes/${quizId}`);
        setQuiz(res.data);
      } catch (err) {
        console.error("Error fetching quiz", err);
      }
    };
    fetchQuiz();
  }, [quizId]);

  // Reset timer on question change
  useEffect(() => {
  if (!quiz) return;

  setTimer(30);
  if (timerRef.current) clearInterval(timerRef.current);

  timerRef.current = setInterval(() => {
    setTimer((prev) => prev - 1);
  }, 1000);

  return () => clearInterval(timerRef.current);
}, [currentQ, quiz]);

useEffect(() => {
  if (timer === 0) {
    handleSkip(); // safe to call here
  }
}, [timer]);


  const handleNext = () => {
    clearInterval(timerRef.current);

    const correct = quiz.questions[currentQ].answer;
    if (selectedOption === correct) {
      setScore((prev) => prev + 1);
    }

    if (currentQ + 1 < quiz.questions.length) {
      setCurrentQ((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      submitResult();
    }
  };

  const handleSkip = () => {
    clearInterval(timerRef.current);

    if (currentQ + 1 < quiz.questions.length) {
      setCurrentQ((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      submitResult();
    }
  };

  const submitResult = async () => {
    
    try {
      await axiosInstance.post("/quizzes/submitscore", {
        quizId: quiz._id,
        score:score,
      });
      setIsSubmitted(true);
    } catch (err) {
      console.error("Result submission failed", err);
    }
  };

  if (!quiz) return <p className="text-center mt-10 text-white">Loading...</p>;

  const question = quiz.questions[currentQ];

  if (isSubmitted) {
    return (
      <div className="max-w-md mx-auto mt-10 p-6 bg-gradient-to-br from-green-900 to-emerald-800 text-center rounded-2xl shadow-2xl border border-green-700">
        <h2 className="text-3xl font-bold text-emerald-300 mb-4 animate-pulse">
          🎉 Quiz Completed!
        </h2>
        <p className="text-xl font-semibold mb-2 text-white">
          Your Score: <span className="text-yellow-300">{score}</span> /{" "}
          {quiz.questions.length}
        </p>
        <button
          className="mt-6 px-5 py-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-lg transition-all duration-200"
          onClick={() => navigate("/dashboard")}
        >
          🔁 Go to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto mt-10 p-8 bg-gradient-to-br from-slate-800 to-gray-900 text-white rounded-3xl shadow-2xl border border-gray-700">
      <h2 className="text-3xl font-extrabold text-center mb-2 text-cyan-300 drop-shadow">
        📘 {quiz.title}
      </h2>

      <p className="text-center text-red-400 font-semibold text-lg mb-6">
        ⏳ Time Left: <span className="text-yellow-300">{timer}s</span>
      </p>

      <div className="mb-6">
        <p className="text-lg font-bold mb-3">
          ❓ Question {currentQ + 1} of {quiz.questions.length}
        </p>
        <p className="text-xl font-semibold text-indigo-200 tracking-wide">
          {question.questionText}
        </p>
      </div>

      <div className="grid gap-4 mb-6">
        {question.options.map((opt, idx) => (
          <button
            key={idx}
            onClick={() => setSelectedOption(opt)}
            className={`w-full text-left px-5 py-3 rounded-xl border transition-all duration-200 ease-in-out
              ${
                selectedOption === opt
                  ? "bg-cyan-900 text-cyan-300 border-cyan-400 scale-[1.02]"
                  : "bg-gray-800 text-white border-gray-700 hover:border-cyan-400 hover:bg-cyan-950 hover:text-cyan-300"
              }`}
          >
            {opt}
          </button>
        ))}
      </div>

      <div className="flex justify-between">
        <button
          onClick={handleSkip}
          className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded-full shadow-md"
        >
          ⏭️ Skip
        </button>

        <button
          onClick={handleNext}
          disabled={!selectedOption}
          className={`px-5 py-2 font-medium rounded-full shadow-md transition-all duration-200 ${
            selectedOption
              ? "bg-emerald-600 hover:bg-emerald-700 text-white"
              : "bg-gray-500 text-gray-300 cursor-not-allowed"
          }`}
        >
          👉 Next
        </button>
      </div>
    </div>
  );
};

export default QuizAttempt;
