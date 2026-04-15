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
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!username) {
      navigate('/')
      return
    }

    fetchQuiz()
  }, [id, username, navigate])

  const fetchQuiz = async () => {
    try {
      const res = await getQuizById(id)
      setQuiz(res.data)
    } catch (err) {
      setError('Failed to load quiz')
    } finally {
      setLoading(false)
    }
  }

  const handleAnswer = (qid, option) => {
    setAnswers(prev => ({ ...prev, [qid]: option }))
  }

  const handleSubmit = async () => {
    if (submitting) return

    setSubmitting(true)

    try {
      const res = await submitQuiz({
        quizId: parseInt(id),
        username,
        answers
      })

      setCurrentResult(res.data)
      navigate('/result')

    } catch (err) {
      setError('Failed to submit quiz')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return <div className="loading">Loading quiz...</div>
  }

  if (!quiz) {
    return <div className="error-msg">{error || 'Unable to load quiz.'}</div>
  }

  const totalQuestions = quiz.questions?.length || 0
  const completed = Object.keys(answers).length
  const progress = totalQuestions > 0 ? Math.round((completed / totalQuestions) * 100) : 0
  const canSubmit = totalQuestions > 0 && completed === totalQuestions

  return (
    <div className="container" style={{ paddingTop: 40, maxWidth: 980 }}>
      
      <div className="page-header">
        <div>
          <p className="section-label">Quiz Challenge</p>
          <h1 className="page-title">{quiz.title}</h1>
          <p className="page-copy">Answer all questions and review your result in detail.</p>
        </div>

        <div className="quiz-summary">
          <span className="badge badge-accent">{totalQuestions} Questions</span>
          <span className="badge badge-warning">{completed} Answered</span>
        </div>
      </div>

      {/* Progress */}
      <div className="progress-bar">
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <div className="progress-label">Progress: {progress}%</div>
      </div>

      {/* Questions */}
      <div className="quiz-panel">
        {quiz.questions.map((q, index) => (
          <div className="question-card" key={q.id}>
            
            <div className="question-heading">
              <div>
                <div className="question-number">Question {index + 1}</div>
                <p className="question-text">{q.questionText}</p>
              </div>

              <span className="badge badge-accent">
                {q.options.length} choices
              </span>
            </div>

            <div className="answer-grid">
              {q.options.map((opt, i) => {
                const selected = answers[q.id] === opt

                return (
                  <button
                    key={i}
                    type="button"
                    className={`answer-btn ${selected ? 'selected' : ''}`}
                    onClick={() => handleAnswer(q.id, opt)}
                  >
                    {opt}
                  </button>
                )
              })}
            </div>

          </div>
        ))}
      </div>

      {/* Actions */}
      <div className="actions-row">
        <button
          className="btn btn-primary"
          disabled={!canSubmit || submitting}
          onClick={handleSubmit}
        >
          {submitting
            ? 'Submitting...'
            : canSubmit
            ? 'Submit Quiz'
            : `Answer all ${totalQuestions} questions`}
        </button>

        <button
          className="btn btn-secondary"
          onClick={() => navigate('/')}
        >
          Back to Home
        </button>
      </div>

      {/* Error */}
      {error && <div className="error-msg" style={{ marginTop: 20 }}>{error}</div>}
    </div>
  )
}