import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:8080/api/quizzes',
  headers: { 'Content-Type': 'application/json' }
})

api.interceptors.response.use(
  res => res,
  err => {
    const msg = err.response?.data?.message || err.message || 'Something went wrong'
    return Promise.reject(new Error(msg))
  }
)

export const getAllQuizzes = () => api.get('/')
export const getQuizById = (id) => api.get(`/${id}`)   // ✅ FIX
export const createQuiz = (data) => api.post('/', data)
export const addQuestion = (data) => api.post('/question', data)
export const submitQuiz = (data) => api.post('/submit', data)
export const getAllResults = () => api.get('/results')