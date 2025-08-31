import React, { useState } from 'react';
import axiosInstance from '../utils/axiosInstance';

const CreateQuiz = () => {
  const [title, setTitle] = useState('');
  const [questionText, setQuestionText] = useState('');
  const [options, setOptions] = useState(['', '', '', '']);
  const [answer, setAnswer] = useState('');
  const [questions, setQuestions] = useState([]);

  const handleAddQuestion = () => {
    if (!questionText || !answer || options.some((opt) => opt.trim() === '')) {
      alert('Please fill all fields before adding the question.');
      return;
    }

    const newQuestion = {
      questionText,
      options,
      answer,
    };

    setQuestions((prev) => [...prev, newQuestion]);
    setQuestionText('');
    setOptions(['', '', '', '']);
    setAnswer('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || questions.length === 0) {
      alert('Please enter a title and at least one question.');
      return;
    }

    try {
      await axiosInstance.post('/quizzes/create', { title, questions });
      alert('Quiz created successfully!');
      setTitle('');
      setQuestions([]);
    } catch (err) {
      console.error(err);
      alert('Error creating quiz');
    }
  };

  return (
    <div className="max-w-3xl mx-auto mt-8 p-6 bg-gradient-to-br from-[#0f172a] to-[#1e293b] text-white rounded-xl shadow-lg transition-all duration-300">
      <h2 className="text-xl font-bold mb-4 tracking-wide text-pink-400 border-b border-pink-600 pb-2 uppercase">
        📝 Create a New Quiz
      </h2>

      <input
        type="text"
        placeholder="Quiz Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
        className="w-full text-sm bg-slate-800 text-white border border-blue-500 p-2 mb-3 rounded focus:outline-none focus:ring-2 focus:ring-pink-500"
      />

      <div className="bg-slate-900 border border-pink-500 p-4 rounded mb-5">
        <input
          type="text"
          placeholder="Enter question"
          value={questionText}
          onChange={(e) => setQuestionText(e.target.value)}
          className="w-full text-sm bg-slate-800 text-white border border-blue-500 p-2 mb-3 rounded focus:outline-none focus:ring-2 focus:ring-pink-500"
        />

        {options.map((opt, i) => (
          <input
            key={i}
            type="text"
            placeholder={`Option ${i + 1}`}
            value={opt}
            onChange={(e) => {
              const updated = [...options];
              updated[i] = e.target.value;
              setOptions(updated);
            }}
            className="w-full text-sm bg-slate-800 text-white border border-blue-500 p-2 mb-2 rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        ))}

        <input
          type="text"
          placeholder="Correct answer"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          className="w-full text-sm bg-slate-800 text-white border border-green-500 p-2 mb-3 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
        />

        <button
          type="button"
          onClick={handleAddQuestion}
          className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold text-sm py-2 rounded transition duration-200 ease-in-out shadow-md hover:scale-105"
        >
          ➕ Add Question
        </button>
      </div>

      {questions.length > 0 && (
        <div className="mb-4">
          <h3 className="text-sm font-bold text-purple-400 mb-2">
            📚 Questions Added:
          </h3>
          <ul className="list-disc ml-6 space-y-1 text-sm text-gray-200">
            {questions.map((q, i) => (
              <li key={i}>
                <span className="text-pink-300">Q{i + 1}:</span> {q.questionText}
              </li>
            ))}
          </ul>
        </div>
      )}

      <button
        type="submit"
        onClick={handleSubmit}
        className="w-full bg-pink-600 hover:bg-pink-700 text-white font-bold py-2 rounded transition duration-200 ease-in-out shadow-md hover:scale-105"
      >
        🚀 Submit Quiz
      </button>
    </div>
  );
};

export default CreateQuiz;
