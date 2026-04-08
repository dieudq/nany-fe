import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export default function FamilyDashboard() {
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
          <h1 className="text-2xl font-bold text-green-600">👨‍👩‍👧 Family Dashboard</h1>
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
          <button className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600">
            🏠 Browse
          </button>
          <button
            onClick={() => navigate('/family/bookings')}
            className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300"
          >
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

        <div className="mb-8">
          <input
            type="text"
            placeholder="Search workers..."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
              <div className="bg-gradient-to-r from-blue-500 to-purple-500 h-32"></div>
              <div className="p-4">
                <h3 className="text-lg font-bold text-gray-800">Worker {i}</h3>
                <p className="text-sm text-gray-600">⭐ 4.8 (42 reviews)</p>
                <p className="text-sm text-gray-600 mt-2">Languages: English B2, Vietnamese</p>
                <p className="text-lg font-bold text-green-600 mt-3">250k/hour</p>
                <button
                  onClick={() => navigate(`/family/worker/${i}`)}
                  className="w-full mt-4 bg-green-500 hover:bg-green-600 text-white py-2 rounded"
                >
                  View Profile
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
