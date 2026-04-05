import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getQuizById, submitQuiz } from '../services/api'
import { useQuiz } from '../context/QuizContext'

export default function QuizPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { username, setCurrentResult } = useQuiz()

  const [quiz, setQuiz] = useState(null)
  const [answers, setAnswers] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!username) {
      navigate('/')
      return
    }

    getQuizById(id)   // ✅ FIX
      .then(res => {
        setQuiz(res.data)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })

  }, [id, username, navigate])

  const handleAnswer = (qid, option) => {
    setAnswers(prev => ({ ...prev, [qid]: option }))
  }

  const handleSubmit = async () => {
    try {
      const res = await submitQuiz({
        quizId: parseInt(id),
        username,
        answers
      })

      setCurrentResult(res.data)
      navigate('/result')

    } catch (err) {
      setError(err.message)
    }
  }

  if (loading) return <p>Loading...</p>
  if (!quiz) return <p>{error}</p>

  return (
    <div>
      <h2>{quiz.title}</h2>

      {quiz.questions.map(q => (
        <div key={q.id}>
          <p>{q.questionText}</p>

          {q.options.map((opt, i) => (
            <button key={i} onClick={() => handleAnswer(q.id, opt)}>
              {opt}
            </button>
          ))}
        </div>
      ))}

      <button onClick={handleSubmit}>Submit</button>
    </div>
  )
}