import React, { useState, useEffect } from 'react'
import { createQuiz, addQuestion, getAllQuizzes } from '../services/api'
import { useQuiz } from '../context/QuizContext'

export default function AdminPage() {
  const { quizzes, setQuizzes } = useQuiz()
  const [tab, setTab] = useState('quiz')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState({ text: '', type: '' })

  // Quiz form
  const [quizTitle, setQuizTitle] = useState('')
  const [quizDesc, setQuizDesc] = useState('')

  // Question form
  const [selectedQuizId, setSelectedQuizId] = useState('')
  const [questionText, setQuestionText] = useState('')
  const [options, setOptions] = useState(['', '', '', ''])
  const [correctAnswer, setCorrectAnswer] = useState('')

  useEffect(() => {
    getAllQuizzes().then(res => setQuizzes(res.data)).catch(() => {})
  }, [])

  const showMsg = (text, type) => {
    setMessage({ text, type })
    setTimeout(() => setMessage({ text: '', type: '' }), 4000)
  }

  const handleCreateQuiz = async (e) => {
    e.preventDefault()
    if (!quizTitle.trim()) return showMsg('Quiz title is required', 'error')
    setLoading(true)
    try {
      const res = await createQuiz({ title: quizTitle, description: quizDesc })
      setQuizzes(prev => [...prev, res.data])
      setQuizTitle(''); setQuizDesc('')
      showMsg(`Quiz "${res.data.title}" created successfully!`, 'success')
    } catch (err) { showMsg(err.message, 'error') }
    setLoading(false)
  }

  const handleUpdateOption = (i, val) => {
    const newOpts = [...options]; newOpts[i] = val; setOptions(newOpts)
  }

  const handleAddQuestion = async (e) => {
    e.preventDefault()
    if (!selectedQuizId) return showMsg('Select a quiz first', 'error')
    if (!questionText.trim()) return showMsg('Question text is required', 'error')
    const validOpts = options.filter(o => o.trim())
    if (validOpts.length < 2) return showMsg('Add at least 2 options', 'error')
    if (!correctAnswer) return showMsg('Select the correct answer', 'error')
    setLoading(true)
    try {
      await addQuestion({ questionText, options: validOpts, correctAnswer, quizId: parseInt(selectedQuizId) })
      setQuestionText(''); setOptions(['', '', '', '']); setCorrectAnswer('')
      // Refresh quiz list to update question count
      const res = await getAllQuizzes(); setQuizzes(res.data)
      showMsg('Question added successfully!', 'success')
    } catch (err) { showMsg(err.message, 'error') }
    setLoading(false)
  }

  const tabStyle = (t) => ({
    padding: '9px 20px', borderRadius: 8, border: 'none',
    background: tab === t ? '#6c63ff' : '#1c1c28',
    color: tab === t ? '#fff' : '#888899',
    fontWeight: 600, cursor: 'pointer', fontSize: '0.9rem',
    transition: 'all 0.2s'
  })

  return (
    <div className="container" style={{ paddingTop: 40, maxWidth: 680 }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: 4 }}>Admin Panel</h1>
        <p style={{ color: '#888899' }}>Manage quizzes and questions</p>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 28 }}>
        <button style={tabStyle('quiz')} onClick={() => setTab('quiz')}>Create Quiz</button>
        <button style={tabStyle('question')} onClick={() => setTab('question')}>Add Question</button>
        <button style={tabStyle('list')} onClick={() => setTab('list')}>Quiz List</button>
      </div>

      {message.text && (
        <div className={message.type === 'error' ? 'error-msg' : 'success-msg'}>{message.text}</div>
      )}

      {tab === 'quiz' && (
        <div className="card">
          <h2 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: 20 }}>Create New Quiz</h2>
          <form onSubmit={handleCreateQuiz}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', fontSize: '0.85rem', color: '#888899', marginBottom: 6 }}>Quiz Title *</label>
              <input value={quizTitle} onChange={e => setQuizTitle(e.target.value)}
                placeholder="e.g. General Knowledge Quiz" style={{ width: '100%' }} />
            </div>
            <div style={{ marginBottom: 20 }}>
              <label style={{ display: 'block', fontSize: '0.85rem', color: '#888899', marginBottom: 6 }}>Description (optional)</label>
              <textarea value={quizDesc} onChange={e => setQuizDesc(e.target.value)}
                placeholder="Brief description of the quiz..."
                style={{ width: '100%', resize: 'vertical', minHeight: 80 }} />
            </div>
            <button className="btn btn-primary" type="submit" disabled={loading}>
              {loading ? 'Creating...' : '+ Create Quiz'}
            </button>
          </form>
        </div>
      )}

      {tab === 'question' && (
        <div className="card">
          <h2 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: 20 }}>Add Question to Quiz</h2>
          <form onSubmit={handleAddQuestion}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', fontSize: '0.85rem', color: '#888899', marginBottom: 6 }}>Select Quiz *</label>
              <select value={selectedQuizId} onChange={e => setSelectedQuizId(e.target.value)} style={{ width: '100%' }}>
                <option value="">-- Select a quiz --</option>
                {quizzes.map(q => <option key={q.id} value={q.id}>{q.title}</option>)}
              </select>
            </div>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', fontSize: '0.85rem', color: '#888899', marginBottom: 6 }}>Question Text *</label>
              <textarea value={questionText} onChange={e => setQuestionText(e.target.value)}
                placeholder="Enter your question here..."
                style={{ width: '100%', resize: 'vertical', minHeight: 70 }} />
            </div>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', fontSize: '0.85rem', color: '#888899', marginBottom: 10 }}>Options * (min 2)</label>
              {options.map((opt, i) => (
                <div key={i} style={{ display: 'flex', gap: 10, marginBottom: 8, alignItems: 'center' }}>
                  <span style={{
                    width: 28, height: 28, borderRadius: 6, flexShrink: 0,
                    background: '#2a2a3e', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '0.75rem', fontWeight: 700, color: '#6c63ff', fontFamily: 'DM Mono, monospace'
                  }}>{['A','B','C','D'][i]}</span>
                  <input value={opt} onChange={e => handleUpdateOption(i, e.target.value)}
                    placeholder={`Option ${['A','B','C','D'][i]}`} style={{ flex: 1 }} />
                </div>
              ))}
            </div>
            <div style={{ marginBottom: 20 }}>
              <label style={{ display: 'block', fontSize: '0.85rem', color: '#888899', marginBottom: 6 }}>Correct Answer *</label>
              <select value={correctAnswer} onChange={e => setCorrectAnswer(e.target.value)} style={{ width: '100%' }}>
                <option value="">-- Select correct answer --</option>
                {options.filter(o => o.trim()).map((opt, i) => (
                  <option key={i} value={opt}>{opt}</option>
                ))}
              </select>
            </div>
            <button className="btn btn-success" type="submit" disabled={loading}>
              {loading ? 'Adding...' : '+ Add Question'}
            </button>
          </form>
        </div>
      )}

      {tab === 'list' && (
        <div>
          <h2 style={{ fontSize: '1rem', fontWeight: 600, color: '#888899', marginBottom: 16, textTransform: 'uppercase', letterSpacing: '0.05em', fontSize: '0.8rem' }}>
            All Quizzes ({quizzes.length})
          </h2>
          {quizzes.length === 0 && (
            <div className="card" style={{ textAlign: 'center', padding: 40, color: '#888899' }}>No quizzes yet.</div>
          )}
          {quizzes.map(quiz => (
            <div key={quiz.id} className="card" style={{ marginBottom: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontWeight: 600 }}>{quiz.title}</div>
                {quiz.description && <div style={{ color: '#888899', fontSize: '0.85rem', marginTop: 2 }}>{quiz.description}</div>}
              </div>
              <span className="badge badge-accent">{quiz.questionCount} questions</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
