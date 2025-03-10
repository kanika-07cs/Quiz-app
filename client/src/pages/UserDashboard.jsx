import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../styles/userDashboard.css';

const UserDashboard = () => {
  const [category, setCategory] = useState('');
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState([]);
  const [quizStarted, setQuizStarted] = useState(false);
  const navigate = useNavigate();

  // Fetch questions from API
  const fetchQuestions = async () => {
    if (!category) return;

    // Map category names to OpenTDB API category IDs
    const categoryMap = {
      Maths: 19,
      Physics: 17,
      GK: 9
    };

    try {
      const res = await axios.get(`https://opentdb.com/api.php?amount=20&category=${categoryMap[category]}&type=multiple`);
      setQuestions(res.data.results);
      setQuizStarted(true);
      setUserAnswers(Array(20).fill(null)); // Initialize answers with null
      setCurrentQuestionIndex(0);
    } catch (error) {
      console.error('Error fetching questions:', error);
    }
  };

  // Shuffle answers for randomness
  const shuffleAnswers = (question) => {
    return [...question.incorrect_answers, question.correct_answer].sort(() => Math.random() - 0.5);
  };

  // Store quiz result in the database
  const saveQuizResult = async (username, category, score) => {
    try {
      await axios.post("http://localhost:5000/api/history", { username, category, score });
    } catch (error) {
      console.error("Error saving quiz result:", error);
    }
  };

  // Handle answer selection
  const handleAnswerSelect = (selectedAnswer) => {
    const updatedAnswers = [...userAnswers];
    updatedAnswers[currentQuestionIndex] = {
      question: questions[currentQuestionIndex].question,
      userAnswer: selectedAnswer,
      correctAnswer: questions[currentQuestionIndex].correct_answer,
    };
    setUserAnswers(updatedAnswers);
  };

  // Handle navigation buttons
  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      // Calculate score
      const correctAnswers = userAnswers.filter(ans => ans && ans.userAnswer === ans.correctAnswer).length;
      saveQuizResult("user", category, correctAnswers);
      navigate('/result', { state: { score: correctAnswers, total: questions.length, userAnswers } });
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  // Quit Quiz handler
  const handleQuitQuiz = () => {
    setQuizStarted(false);
    setQuestions([]);
    setCurrentQuestionIndex(0);
    setUserAnswers([]);
    setCategory('');
  };

  return (
    <div className="user-dashboard">
      {!quizStarted ? (
        <>
          <h1>Choose a Category</h1>
          <select onChange={(e) => setCategory(e.target.value)} value={category} disabled={quizStarted}>
            <option value="">Select a category</option>
            <option value="Maths">Mathematics</option>
            <option value="Physics">Physics</option>
            <option value="GK">General Knowledge</option>
          </select>

          <button onClick={fetchQuestions} disabled={!category}>
            Start Quiz
          </button>

          {/* History Button */}
          <button className="history-button" onClick={() => navigate('/history')}>
            View History
          </button>
        </>
      ) : (
        <div className="quiz-container">
          {/* Question and Answer Section */}
          {questions.length > 0 && (
            <div className="question">
              <h3>
                {currentQuestionIndex + 1}.{" "}
                <span dangerouslySetInnerHTML={{ __html: questions[currentQuestionIndex].question }} />
              </h3>
              <div className="answers">
                {shuffleAnswers(questions[currentQuestionIndex]).map((answer, j) => (
                  <button
                    key={j}
                    className={userAnswers[currentQuestionIndex]?.userAnswer === answer ? 'selected' : ''}
                    onClick={() => handleAnswerSelect(answer)}
                  >
                    <span dangerouslySetInnerHTML={{ __html: answer }} />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quit Quiz Button (Bottom-Left) */}
          <button className="quit-button" onClick={handleQuitQuiz}>
            Quit Quiz
          </button>

          {/* Navigation Buttons */}
          <div className="navigation-buttons">
            <button onClick={handlePreviousQuestion} disabled={currentQuestionIndex === 0}>
              Previous
            </button>
            <button onClick={handleNextQuestion} disabled={!userAnswers[currentQuestionIndex]}>
              {currentQuestionIndex === questions.length - 1 ? "Finish Quiz" : "Next"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserDashboard;
