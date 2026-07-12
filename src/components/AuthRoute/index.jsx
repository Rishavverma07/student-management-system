import { Navigate, Outlet } from 'react-router-dom'
import useAuth from '../../hooks/useAuth'

function AuthRoute() {
  const { isAuthenticated } = useAuth()

  if (isAuthenticated) {
    return <Navigate to="/" replace />
  }

  return <Outlet />
}

export default AuthRoute
