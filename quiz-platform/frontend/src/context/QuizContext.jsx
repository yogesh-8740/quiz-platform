import React, { createContext, useContext, useState } from 'react'

const QuizContext = createContext(null)

export function QuizProvider({ children }) {
  const [quizzes, setQuizzes] = useState([])
  const [currentResult, setCurrentResult] = useState(null)
  const [username, setUsername] = useState(localStorage.getItem('quiz_username') || '')

  const saveUsername = (name) => {
    setUsername(name)
    localStorage.setItem('quiz_username', name)
  }

  return (
    <QuizContext.Provider value={{
      quizzes, setQuizzes,
      currentResult, setCurrentResult,
      username, saveUsername
    }}>
      {children}
    </QuizContext.Provider>
  )
}

export const useQuiz = () => useContext(QuizContext)
