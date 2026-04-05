import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { QuizProvider } from './context/QuizContext'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import QuizPage from './pages/QuizPage'
import ResultPage from './pages/ResultPage'
import AdminPage from './pages/AdminPage'

export default function App() {
  return (
    
      <QuizProvider>
        <div style={{ minHeight: '100vh' }}>
          <Navbar />
          <main style={{ paddingTop: '80px', paddingBottom: '60px' }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/quiz/id" element={<QuizPage />} />
              <Route path="/result" element={<ResultPage />} />
              <Route path="/admin" element={<AdminPage />} />
            </Routes>
          </main>
        </div>
      </QuizProvider>
    
  )
}