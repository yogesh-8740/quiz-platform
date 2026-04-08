import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useQuiz } from '../context/QuizContext'

export default function ResultPage() {
  const navigate = useNavigate()
  const { currentResult } = useQuiz()

  if (!currentResult) {
    navigate('/')
    return null
  }

  const { username, score, totalQuestions, quizTitle, percentage, attemptedAt } = currentResult
  const passed = percentage >= 50
  const grade = percentage >= 90 ? 'A+' : percentage >= 80 ? 'A' : percentage >= 70 ? 'B' : percentage >= 60 ? 'C' : percentage >= 50 ? 'D' : 'F'
  const gradeColor = percentage >= 70 ? '#00e676' : percentage >= 50 ? '#ffab40' : '#ff5252'

  const time = attemptedAt ? new Date(attemptedAt).toLocaleString() : ''

  return (
    <div className="container" style={{ paddingTop: 40, maxWidth: 980 }}>
      <div className="result-panel">
        <div className="result-header">
          <div>
            <div className="section-label">Quiz Complete</div>
            <h1 className="page-title">Your Result</h1>
            <p className="page-copy">Review your score and see which questions you answered correctly.</p>
          </div>

          <div className="grade-pill" style={{ borderColor: gradeColor, color: gradeColor }}>
            {percentage >= 70 ? 'Passed' : percentage >= 50 ? 'Near Passing' : 'Needs Practice'}
          </div>
        </div>

        <div className="result-grid">
          <div className="metric-card">
            <div className="metric-label">Score</div>
            <div className="metric-value">{score}/{totalQuestions}</div>
          </div>
          <div className="metric-card">
            <div className="metric-label">Accuracy</div>
            <div className="metric-value">{percentage}%</div>
          </div>
          <div className="metric-card">
            <div className="metric-label">Grade</div>
            <div className="metric-value">{grade}</div>
          </div>
          <div className="metric-card">
            <div className="metric-label">Attempted</div>
            <div className="metric-value">{time}</div>
          </div>
        </div>

        <div className="actions-row" style={{ marginTop: 24 }}>
          <button className="btn btn-primary" onClick={() => navigate('/')}>Back to Quizzes</button>
          <button className="btn btn-secondary" onClick={() => navigate(`/quiz/${currentResult.quizId}`)}>Retry Quiz</button>
        </div>
      </div>

      <div className="review-section">
        <div className="section-title">Review Answers</div>
        {currentResult.reviewQuestions.map((item, index) => (
          <div key={item.id} className={`review-card ${item.correct ? 'review-correct' : 'review-wrong'}`}>
            <div className="review-card-header">
              <div>
                <div className="review-question-number">Question {index + 1}</div>
                <p className="review-question-text">{item.questionText}</p>
              </div>
              <span className={`badge ${item.correct ? 'badge-success' : 'badge-danger'}`}>
                {item.correct ? 'Correct' : 'Incorrect'}
              </span>
            </div>

            <div className="answer-grid">
              {item.options.map(option => {
                const isSelected = option === item.selectedAnswer
                const isCorrect = option === item.correctAnswer
                return (
                  <button
                    key={option}
                    type="button"
                    className={`answer-pill ${isSelected ? 'selected' : ''} ${isCorrect ? 'correct' : ''} ${!item.correct && isSelected ? 'wrong' : ''}`}
                  >
                    {option}
                  </button>
                )
              })}
            </div>

            {!item.correct && item.selectedAnswer && (
              <div className="review-footer">
                <span>Correct answer:</span>
                <strong>{item.correctAnswer}</strong>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
