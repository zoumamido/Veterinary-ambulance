import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Pets from './components/Pets/Pets'
import Owners from './components/Owners/Owners'
import Appointments from './components/Appointments/Appointments'
import Vets from './components/Vets/Vets'
import NavigationHeader from './components/NavigationHeader/NavigationHeader'

function App() {
  return (
    <Router>
      <NavigationHeader />

      <Routes>
        {/* Default route for "/" */}
        <Route path="/" element={<Navigate to="/pets" replace />} />

        {/* Your existing routes */}
        <Route path="/pets" element={<Pets />} />
        <Route path="/vets" element={<Vets />} />
        <Route path="/owners" element={<Owners />} />
        <Route path="/appointments" element={<Appointments />} />
      </Routes>
    </Router>
  )
}

export default App