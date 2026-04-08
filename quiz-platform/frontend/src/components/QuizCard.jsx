import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function QuizCard({ quiz }) {
  const navigate = useNavigate()

  return (
    <div className="quiz-card">
      <div>
        <h3>{quiz.title}</h3>
        <p>{quiz.description || 'No description provided yet.'}</p>
      </div>

      <div className="quiz-card-footer">
        <span className="badge badge-accent">{quiz.questionCount || 0} questions</span>
        <button className="btn btn-primary" onClick={() => navigate(`/quiz/${quiz.id}`)}>
          Start Quiz
        </button>
      </div>
    </div>
  )
}