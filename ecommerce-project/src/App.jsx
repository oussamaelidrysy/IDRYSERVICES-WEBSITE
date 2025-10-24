import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { HomePage } from './pages/HomePage'
import './App.css'

function App() {
  return (
      <Routes>
        <Route index element={<HomePage />} />
        <Route path="checkout" element={<h1>404: Page Not Found</h1>} />
      </Routes> 
  )
}

export default App