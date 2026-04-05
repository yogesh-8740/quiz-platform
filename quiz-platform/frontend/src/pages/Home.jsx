import React, { useEffect, useState } from 'react'
import { useQuiz } from '../context/QuizContext'
import { getAllQuizzes } from '../services/api'
import QuizCard from '../components/QuizCard'

export default function Home() {
  const { quizzes, setQuizzes, username, saveUsername } = useQuiz()
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [nameInput, setNameInput] = useState(username)
  const [editingName, setEditingName] = useState(!username)

  useEffect(() => {
    getAllQuizzes()
      .then(res => { setQuizzes(res.data); setLoading(false) })
      .catch(err => { setError(err.message); setLoading(false) })
  }, [])

  const handleSaveName = () => {
    if (nameInput.trim()) { saveUsername(nameInput.trim()); setEditingName(false) }
  }

  return (
    <div className="container" style={{ paddingTop: '40px' }}>
      {/* Hero */}
      <div style={{ textAlign: 'center', marginBottom: '48px' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          background: 'rgba(108,99,255,0.1)', border: '1px solid rgba(108,99,255,0.25)',
          borderRadius: 20, padding: '6px 16px', marginBottom: 20,
          fontSize: '0.8rem', color: '#6c63ff', fontWeight: 600
        }}>⚡ Online Quiz Platform</div>
        <h1 style={{
          fontSize: 'clamp(2rem, 5vw, 3.2rem)', fontWeight: 700,
          background: 'linear-gradient(135deg, #e8e8f0 0%, #6c63ff 100%)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          marginBottom: 16, lineHeight: 1.2
        }}>Test Your Knowledge</h1>
        <p style={{ color: '#888899', fontSize: '1.05rem', maxWidth: 480, margin: '0 auto' }}>
          Choose a quiz below, answer all questions, and get instant results.
        </p>
      </div>

      {/* Username */}
      <div className="card" style={{ marginBottom: 32, maxWidth: 480, margin: '0 auto 32px' }}>
        {editingName ? (
          <div>
            <label style={{ fontSize: '0.85rem', color: '#888899', display: 'block', marginBottom: 8 }}>
              Your name (required to attempt quizzes)
            </label>
            <div style={{ display: 'flex', gap: 10 }}>
              <input value={nameInput} onChange={e => setNameInput(e.target.value)}
                placeholder="Enter your name..." style={{ flex: 1 }}
                onKeyDown={e => e.key === 'Enter' && handleSaveName()} />
              <button className="btn btn-primary" onClick={handleSaveName}>Save</button>
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: '0.8rem', color: '#888899', marginBottom: 2 }}>Attempting as</div>
              <div style={{ fontWeight: 600, fontSize: '1.05rem' }}>👤 {username}</div>
            </div>
            <button className="btn btn-secondary" style={{ fontSize: '0.85rem', padding: '7px 14px' }}
              onClick={() => setEditingName(true)}>Change</button>
          </div>
        )}
      </div>

      {/* Quiz Grid */}
      <h2 style={{ fontSize: '1.1rem', fontWeight: 600, color: '#888899', marginBottom: 20, letterSpacing: '0.05em', textTransform: 'uppercase',  }}>
        Available Quizzes
      </h2>
      {loading && <div className="loading">Loading quizzes...</div>}
      {error && <div className="error-msg">{error}</div>}
      {!loading && !error && quizzes.length === 0 && (
        <div className="card" style={{ textAlign: 'center', padding: '48px', color: '#888899' }}>
          <div style={{ fontSize: '3rem', marginBottom: 12 }}>📭</div>
          <p>No quizzes yet. Ask the admin to create some!</p>
        </div>
      )}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20 }}>
        {quizzes.map(quiz => (
          <QuizCard key={quiz.id} quiz={quiz} />
        ))}
      </div>
    </div>
  )
}
