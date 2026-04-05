import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function QuizCard({ quiz }) {
  const navigate = useNavigate()

  return (
    <div className="card">
      <h3>{quiz.title}</h3>
      <p>{quiz.description}</p>

      <button
        className="btn btn-primary"
        onClick={() => navigate(`/quiz/${quiz.id}`)}   // ✅ FIX (NO :)
      >
        Start Quiz
      </button>
    </div>
  )
}