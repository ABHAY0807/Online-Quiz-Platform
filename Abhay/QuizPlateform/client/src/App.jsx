import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import QuizList from "./pages/QuizList";
import QuizAttempt from "./pages/QuizAttempt";
import ResultPage from "./pages/ResultPage";
import CreateQuiz from "./pages/CreateQuiz";
import ProtectedRoute from "./components/ProtectedRoute";
import Error404 from "./pages/Error404";
import { useAuth } from "./context/AuthContext";
import Leaderboard from "./components/Leaderboard";

function App() {
  const { user } = useAuth();

  return (
    <Router>
      {/* 🔲 Full Screen Background Layer */}
      <div className="fixed top-0 left-0 w-full h-full z-[-1] bg-gradient-to-br from-[#1e1b4b] via-[#312e81] to-[#000] bg-no-repeat bg-cover" />

      {/* 🌐 App Layout */}
      <Navbar />
      <div className="p-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* 🔐 Protected Routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/quizzes" element={<QuizList />} />
            <Route path="/attempt/:quizId" element={<QuizAttempt />} />
            <Route path="/result/:quizId" element={<ResultPage />} />
            <Route path="/create-quiz" element={<CreateQuiz />} />
            <Route path="/*" element={<Error404 />} />
          </Route>
        </Routes>
      </div>
    </Router>
  );
}

export default App;
