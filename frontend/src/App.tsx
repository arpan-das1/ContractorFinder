import { Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import Auth from './auth/auth_main'

function App() {
  return (
    <>
      <Routes>
        <Route path='/' element={<Navigate to={'/auth'} replace />} />
        <Route path='/auth/*' element={<Auth />} />
      </Routes>
    </>
  )
}

export default App
