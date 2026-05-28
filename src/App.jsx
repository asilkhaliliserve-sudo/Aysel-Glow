import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Test from './pages/Test'
import Result from './pages/Result'
import Routine from './pages/Routine'
import Tips from './pages/Tips'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="flex-grow-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/test" element={<Test />} />
          <Route path="/result" element={<Result />} />
          <Route path="/routine" element={<Routine />} />
          <Route path="/tips" element={<Tips />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}

export default App
