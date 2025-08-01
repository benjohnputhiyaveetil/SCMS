import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Signup from './components/Signup'
import Home from './components/Home'
import Login from './components/Login'

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
