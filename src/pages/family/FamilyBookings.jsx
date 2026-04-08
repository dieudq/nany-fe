import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export default function FamilyBookings() {
  const navigate = useNavigate()
  const { logout } = useAuth()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-green-600">📅 My Bookings</h1>
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
          >
            Logout
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        <nav className="mb-8 flex gap-4 flex-wrap">
          <button
            onClick={() => navigate('/family/dashboard')}
            className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300"
          >
            🏠 Browse
          </button>
          <button className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600">
            📅 Bookings
          </button>
          <button
            onClick={() => navigate('/family/profile')}
            className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300"
          >
            👤 Profile
          </button>
          <button
            onClick={() => navigate('/family/messaging')}
            className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300"
          >
            💬 Messages
          </button>
        </nav>

        <p className="text-center text-gray-600 py-12">Family Bookings Component</p>
      </div>
    </div>
  )
}
