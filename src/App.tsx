import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'
import { Lessons } from './pages/Lessons'
import { LessonDetail } from './pages/LessonDetail'
import { HandRankings } from './pages/HandRankings'
import { Practice } from './pages/Practice'
import { HandEvaluator } from './pages/HandEvaluator'
import { Simulator } from './pages/Simulator'
import { Quiz } from './pages/Quiz'
import { Account } from './pages/Account'
import { Ranges } from './pages/Ranges'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="lessons" element={<Lessons />} />
            <Route path="lessons/:lessonId" element={<LessonDetail />} />
            <Route path="simulator" element={<Simulator />} />
            <Route path="rankings" element={<HandRankings />} />
            <Route path="practice" element={<Practice />} />
            <Route path="quiz" element={<Quiz />} />
            <Route path="ranges" element={<Ranges />} />
            <Route path="evaluator" element={<HandEvaluator />} />
            <Route path="account" element={<Account />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}