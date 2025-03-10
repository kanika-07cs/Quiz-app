import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import '../styles/userDashboard.css';


const ResultPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { score, total, userAnswers } = location.state || { score: 0, total: 0, userAnswers: [] };

  return (
    <div className="result-page">
      <h1>Quiz Completed!</h1>
      <h2>Your Score: {score} / {total}</h2>

      <div className="review-questions">
        {userAnswers.map((item, index) => (
          <div key={index} className="question-review">
            <h3 dangerouslySetInnerHTML={{ __html: item.question }} />
            <p>
              <strong>Your Answer:</strong> <span dangerouslySetInnerHTML={{ __html: item.userAnswer }} style={{ color: item.userAnswer === item.correctAnswer ? 'green' : 'red' }} />
            </p>
            {item.userAnswer !== item.correctAnswer && (
              <p>
                <strong>Correct Answer:</strong> <span dangerouslySetInnerHTML={{ __html: item.correctAnswer }} style={{ color: 'green' }} />
              </p>
            )}
          </div>
        ))}
      </div>

      <button onClick={() => navigate('/user')}>Replay Quiz</button>
    </div>
  );
};

export default ResultPage;
