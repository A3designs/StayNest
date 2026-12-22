import { Navigate, useLocation } from 'react-router-dom'
import { useAppSelector } from '../../store/store.js'
import { selectCurrentUser } from '../../store/user.js'

export function RequireLogin({ children }) {
  const currentUser = useAppSelector(selectCurrentUser)
  const location = useLocation()

  if (!currentUser) {
    return <Navigate to='/login' state={{ from: location }} replace />
  }

  return children
}

export function RequireOwner({ children }) {
  const currentUser = useAppSelector(selectCurrentUser)
  const location = useLocation()

  if (!currentUser) {
    return <Navigate to='/login' state={{ from: location }} replace />
  }

  if (currentUser.role !== 'owner') {
    return <Navigate to='/' replace />
  }

  return children
}
