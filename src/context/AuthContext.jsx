import { createContext, useEffect, useMemo, useState } from 'react'

const USERS_KEY = 'studentms_users'
const SESSION_KEY = 'studentms_session'
const RESET_KEY = 'studentms_reset_email'

export const AuthContext = createContext(null)

const getStoredUsers = () => JSON.parse(localStorage.getItem(USERS_KEY) || '[]')

function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() =>
    JSON.parse(localStorage.getItem(SESSION_KEY) || 'null'),
  )

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(currentUser))
    } else {
      localStorage.removeItem(SESSION_KEY)
    }
  }, [currentUser])

  const signup = ({ name, email, password }) => {
    const users = getStoredUsers()
    const normalizedEmail = email.toLowerCase()

    if (users.some((user) => user.email === normalizedEmail)) {
      throw new Error('An account already exists with this email.')
    }

    const newUser = {
      id: `user-${Date.now()}`,
      name,
      email: normalizedEmail,
      password,
    }

    localStorage.setItem(USERS_KEY, JSON.stringify([...users, newUser]))
    setCurrentUser({
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
    })
  }

  const login = ({ email, password }) => {
    const normalizedEmail = email.toLowerCase()
    const user = getStoredUsers().find(
      (storedUser) =>
        storedUser.email === normalizedEmail && storedUser.password === password,
    )

    if (!user) {
      throw new Error('Invalid email or password.')
    }

    setCurrentUser({
      id: user.id,
      name: user.name,
      email: user.email,
    })
  }

  const requestPasswordReset = (email) => {
    const normalizedEmail = email.toLowerCase()
    const userExists = getStoredUsers().some(
      (user) => user.email === normalizedEmail,
    )

    if (!userExists) {
      throw new Error('No account found with this email.')
    }

    localStorage.setItem(RESET_KEY, normalizedEmail)
  }

  const resetPassword = (password) => {
    const resetEmail = localStorage.getItem(RESET_KEY)

    if (!resetEmail) {
      throw new Error('Please request a password reset first.')
    }

    const users = getStoredUsers().map((user) =>
      user.email === resetEmail ? { ...user, password } : user,
    )

    localStorage.setItem(USERS_KEY, JSON.stringify(users))
    localStorage.removeItem(RESET_KEY)
  }

  const logout = () => {
    setCurrentUser(null)
  }

  const value = useMemo(
    () => ({
      currentUser,
      isAuthenticated: Boolean(currentUser),
      login,
      signup,
      logout,
      requestPasswordReset,
      resetPassword,
    }),
    [currentUser],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export default AuthProvider
