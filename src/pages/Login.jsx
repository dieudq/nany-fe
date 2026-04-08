import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()

  const handleWorkerLogin = () => {
    login('worker')
    navigate('/worker/dashboard')
  }

  const handleFamilyLogin = () => {
    login('family')
    navigate('/family/dashboard')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-2xl p-8 max-w-md w-full">
        <h1 className="text-4xl font-bold text-center mb-2 text-gray-800">👶 Nanny</h1>
        <p className="text-center text-gray-600 mb-8">Marketplace for Premium Care Services</p>

        <div className="space-y-4">
          <button
            onClick={handleWorkerLogin}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-4 rounded-lg transition"
          >
            👩‍💼 Đăng nhập Worker
          </button>

          <button
            onClick={handleFamilyLogin}
            className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-4 rounded-lg transition"
          >
            👨‍👩‍👧 Đăng nhập Family
          </button>
        </div>

        <p className="text-center text-gray-600 text-sm mt-8">
          Mock login - No password needed for demo
        </p>
      </div>
    </div>
  )
}
