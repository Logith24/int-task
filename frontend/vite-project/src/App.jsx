import { Routes, Route } from 'react-router-dom'
import Home from './Home'
import Upload from './Upload'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/upload" element={<Upload />} />
    </Routes>
  )
}