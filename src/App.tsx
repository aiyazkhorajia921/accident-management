import { Routes, Route } from 'react-router-dom'
import AccidentList from './pages/AccidentList'
import CreateAccident from './pages/CreateAccident'
import EditAccident from './pages/EditAccident'

export default function App() {
  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-8">
      <div className="bg-paper shadow-2xl rounded-sm border-l-8 border-ink/70 p-6 sm:p-10">
        <Routes>
          <Route path="/" element={<AccidentList />} />
          <Route path="/new" element={<CreateAccident />} />
          <Route path="/edit/:id" element={<EditAccident />} />
        </Routes>
      </div>
    </div>
  )
}
