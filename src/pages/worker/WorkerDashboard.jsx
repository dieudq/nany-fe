import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export default function WorkerDashboard() {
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
          <h1 className="text-2xl font-bold text-blue-600">👩‍💼 Worker Dashboard</h1>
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
          <button className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
            🏠 Dashboard
          </button>
          <button
            onClick={() => navigate('/worker/bookings')}
            className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300"
          >
            📅 Bookings
          </button>
          <button
            onClick={() => navigate('/worker/profile')}
            className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300"
          >
            👤 Profile
          </button>
          <button
            onClick={() => navigate('/worker/messaging')}
            className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300"
          >
            💬 Messages
          </button>
          <button
            onClick={() => navigate('/worker/earnings')}
            className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300"
          >
            💰 Earnings
          </button>
        </nav>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-gray-600 mb-2">Upcoming Bookings</p>
            <p className="text-3xl font-bold text-blue-600">5</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-gray-600 mb-2">Rating</p>
            <p className="text-3xl font-bold text-yellow-600">⭐ 4.8</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-gray-600 mb-2">This Month Earnings</p>
            <p className="text-3xl font-bold text-green-600">25M</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-gray-600 mb-2">Reviews</p>
            <p className="text-3xl font-bold text-purple-600">42</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-xl font-bold mb-4">📅 Upcoming Bookings</h3>
            <div className="space-y-3">
              <div className="border border-blue-300 bg-blue-50 rounded p-4">
                <p className="font-semibold">Booking #1: John Family</p>
                <p className="text-sm text-gray-600">Date: 2026-04-10 • 14:00-17:00</p>
                <p className="text-sm text-gray-600">Service: Babysitting • 750,000 VND</p>
              </div>
              <div className="border border-blue-300 bg-blue-50 rounded p-4">
                <p className="font-semibold">Booking #2: Sarah & Mike</p>
                <p className="text-sm text-gray-600">Date: 2026-04-12 • 09:00-17:00</p>
                <p className="text-sm text-gray-600">Service: Full-time • 3,500,000 VND</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-xl font-bold mb-4">🔔 Pending Requests (3)</h3>
            <div className="space-y-3">
              <div className="border border-yellow-300 bg-yellow-50 rounded p-4">
                <p className="font-semibold">Family: Emma Davis</p>
                <p className="text-sm text-gray-600">Service: Tutoring • 2 hours</p>
                <button className="mt-2 px-3 py-1 bg-green-500 hover:bg-green-600 text-white rounded text-sm">
                  Accept
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
