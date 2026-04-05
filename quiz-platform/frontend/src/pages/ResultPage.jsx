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
    <div className="container" style={{ paddingTop: 40, maxWidth: 560 }}>
      <div className="card" style={{ textAlign: 'center', padding: '40px 32px', position: 'relative', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: 4,
          background: `linear-gradient(90deg, ${gradeColor}, ${gradeColor}88)`
        }} />

        {/* Grade badge */}
        <div style={{
          width: 90, height: 90, borderRadius: '50%', margin: '0 auto 20px',
          background: `${gradeColor}20`, border: `3px solid ${gradeColor}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '2.2rem', fontWeight: 800, color: gradeColor,
          fontFamily: 'DM Mono, monospace'
        }}>{grade}</div>

        <div style={{ fontSize: '1.5rem', marginBottom: 6 }}>
          {percentage >= 70 ? '🎉' : percentage >= 50 ? '👍' : '💪'}
        </div>
        <h1 style={{ fontSize: '1.6rem', fontWeight: 700, marginBottom: 6 }}>
          {percentage >= 70 ? 'Excellent!' : percentage >= 50 ? 'Good Job!' : 'Keep Practicing!'}
        </h1>
        <p style={{ color: '#888899', marginBottom: 28, fontSize: '0.95rem' }}>
          {username} · {quizTitle}
        </p>

        {/* Score circle */}
        <div style={{
          background: '#13131a', border: '1px solid #2a2a3e', borderRadius: 16,
          padding: '24px', marginBottom: 24
        }}>
          <div style={{ fontSize: '3.5rem', fontWeight: 800, color: gradeColor, fontFamily: 'DM Mono, monospace', lineHeight: 1 }}>
            {score}<span style={{ fontSize: '1.5rem', color: '#888899' }}>/{totalQuestions}</span>
          </div>
          <div style={{ color: '#888899', fontSize: '0.9rem', marginTop: 4 }}>Questions Correct</div>

          <div style={{
            background: '#1c1c28', borderRadius: 8, height: 10, overflow: 'hidden', margin: '16px 0 8px'
          }}>
            <div style={{
              height: '100%', borderRadius: 8,
              background: `linear-gradient(90deg, ${gradeColor}aa, ${gradeColor})`,
              width: `${percentage}%`, transition: 'width 1s ease'
            }} />
          </div>
          <div style={{ fontSize: '1.8rem', fontWeight: 700, color: gradeColor, fontFamily: 'DM Mono, monospace' }}>
            {percentage}%
          </div>
        </div>

        {time && (
          <p style={{ color: '#555566', fontSize: '0.8rem', marginBottom: 24, fontFamily: 'DM Mono, monospace' }}>
            Attempted: {time}
          </p>
        )}

        <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
          <button className="btn btn-primary" onClick={() => navigate('/')}>← Back to Quizzes</button>
          <button className="btn btn-secondary" onClick={() => navigate(`/quiz/${currentResult.quizId}`)}>Retry Quiz</button>
        </div>
      </div>
    </div>
  )
}
