import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Homepage from './pages/Homepage'
import Record from './pages/Record'
import Prediction from './pages/Prediction'
import Analysis from './pages/Analysis'
import Navbar from './components/Navbar'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/record" element={<Record />} />
          <Route path="/prediction" element={<Prediction />} />
          <Route path="/analysis" element={<Analysis />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App;