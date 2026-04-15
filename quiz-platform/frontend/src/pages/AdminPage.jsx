import React, { useState, useEffect } from 'react'
import { createQuiz, addQuestion, getAllQuizzes } from '../services/api'
import { useQuiz } from '../context/QuizContext'

export default function AdminPage() {
  const { quizzes, setQuizzes } = useQuiz()
  const [tab, setTab] = useState('quiz')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState({ text: '', type: '' })

  const [quizTitle, setQuizTitle] = useState('')
  const [quizDesc, setQuizDesc] = useState('')

  const [selectedQuizId, setSelectedQuizId] = useState('')
  const [questionText, setQuestionText] = useState('')
  const [options, setOptions] = useState(['', '', '', ''])
  const [correctAnswer, setCorrectAnswer] = useState('')

  useEffect(() => {
    fetchQuizzes()
  }, [])

  const fetchQuizzes = async () => {
    try {
      const res = await getAllQuizzes()
      setQuizzes(res.data)
    } catch (err) {
      showMsg('Failed to load quizzes', 'error')
    }
  }

  const showMsg = (text, type) => {
    setMessage({ text, type })
    setTimeout(() => setMessage({ text: '', type: '' }), 3000)
  }

  const handleCreateQuiz = async (e) => {
    e.preventDefault()

    if (!quizTitle.trim()) {
      return showMsg('Quiz title is required ⚠️', 'error')
    }

    setLoading(true)
    try {
      const res = await createQuiz({
        title: quizTitle.trim(),
        description: quizDesc.trim()
      })

      setQuizzes(prev => [...prev, res.data])
      setQuizTitle('')
      setQuizDesc('')

      showMsg(`✅ "${res.data.title}" created successfully`, 'success')
    } catch (err) {
      showMsg('Error creating quiz', 'error')
    }
    setLoading(false)
  }

  const handleUpdateOption = (i, val) => {
    const newOpts = [...options]
    newOpts[i] = val
    setOptions(newOpts)
  }

  const handleAddQuestion = async (e) => {
    e.preventDefault()

    if (!selectedQuizId) return showMsg('Select a quiz first ⚠️', 'error')
    if (!questionText.trim()) return showMsg('Enter question text ⚠️', 'error')

    const validOpts = options.filter(o => o.trim())
    if (validOpts.length < 2) return showMsg('Minimum 2 options required ⚠️', 'error')
    if (!correctAnswer) return showMsg('Select correct answer ⚠️', 'error')

    setLoading(true)
    try {
      await addQuestion({
        questionText: questionText.trim(),
        options: validOpts,
        correctAnswer,
        quizId: parseInt(selectedQuizId)
      })

      setQuestionText('')
      setOptions(['', '', '', ''])
      setCorrectAnswer('')

      await fetchQuizzes()

      showMsg('✅ Question added successfully', 'success')
    } catch (err) {
      showMsg('Error adding question', 'error')
    }
    setLoading(false)
  }

  return (
    <div className="container" style={{ paddingTop: 40, maxWidth: 700 }}>
      
      <h1 className="page-title">Admin Panel ⚙️</h1>
      <p className="page-copy">Manage quizzes and questions easily</p>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 10, margin: '25px 0' }}>
        {['quiz', 'question', 'list'].map(t => (
          <button
            key={t}
            className={`btn ${tab === t ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setTab(t)}
          >
            {t === 'quiz' && 'Create Quiz'}
            {t === 'question' && 'Add Question'}
            {t === 'list' && 'Quiz List'}
          </button>
        ))}
      </div>

      {/* Message */}
      {message.text && (
        <div className={message.type === 'error' ? 'error-msg' : 'success-msg'}>
          {message.text}
        </div>
      )}

      {/* CREATE QUIZ */}
      {tab === 'quiz' && (
        <div className="card">
          <h2>Create New Quiz</h2>

          <form onSubmit={handleCreateQuiz}>
            <input
              value={quizTitle}
              onChange={e => setQuizTitle(e.target.value)}
              placeholder="Quiz Title"
              style={{ width: '100%', marginBottom: 12 }}
            />

            <textarea
              value={quizDesc}
              onChange={e => setQuizDesc(e.target.value)}
              placeholder="Description"
              style={{ width: '100%', marginBottom: 15 }}
            />

            <button className="btn btn-primary" disabled={loading}>
              {loading ? 'Creating...' : 'Create Quiz'}
            </button>
          </form>
        </div>
      )}

      {/* ADD QUESTION */}
      {tab === 'question' && (
        <div className="card">
          <h2>Add Question</h2>

          <form onSubmit={handleAddQuestion}>
            <select
              value={selectedQuizId}
              onChange={e => setSelectedQuizId(e.target.value)}
              style={{ width: '100%', marginBottom: 12 }}
            >
              <option value="">Select Quiz</option>
              {quizzes.map(q => (
                <option key={q.id} value={q.id}>{q.title}</option>
              ))}
            </select>

            <textarea
              value={questionText}
              onChange={e => setQuestionText(e.target.value)}
              placeholder="Enter question"
              style={{ width: '100%', marginBottom: 12 }}
            />

            {options.map((opt, i) => (
              <input
                key={i}
                value={opt}
                onChange={e => handleUpdateOption(i, e.target.value)}
                placeholder={`Option ${i + 1}`}
                style={{ width: '100%', marginBottom: 8 }}
              />
            ))}

            <select
              value={correctAnswer}
              onChange={e => setCorrectAnswer(e.target.value)}
              style={{ width: '100%', marginBottom: 15 }}
            >
              <option value="">Select Correct Answer</option>
              {options.filter(o => o.trim()).map((opt, i) => (
                <option key={i} value={opt}>{opt}</option>
              ))}
            </select>

            <button className="btn btn-success" disabled={loading}>
              {loading ? 'Adding...' : 'Add Question'}
            </button>
          </form>
        </div>
      )}

      {/* QUIZ LIST */}
      {tab === 'list' && (
        <div>
          <h3>All Quizzes ({quizzes.length})</h3>

          {quizzes.map(q => (
            <div key={q.id} className="card" style={{ marginBottom: 10 }}>
              <strong>{q.title}</strong>
              <p style={{ color: '#888' }}>{q.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}