import { createSlice } from '@reduxjs/toolkit'
import {
  loadFromServer,
  saveSafely,
  saveToServer,
  updateOnServer,
} from '../api/jsonServer'
import { normalizeEmail } from '../utils/helpers'

const SAVED_USER_KEY = 'staynest-current-user'
const SERVER_OFF_MESSAGE =
  'Cannot reach the server. Run npm run server, then try again.'

function loadSavedUser() {
  try {
    const saved = JSON.parse(localStorage.getItem(SAVED_USER_KEY))
    return saved?.id && saved?.email && saved?.name ? saved : null
  } catch {
    return null
  }
}

function saveUserToStorage(user) {
  try {
    localStorage.setItem(SAVED_USER_KEY, JSON.stringify(user))
  } catch (error) {
    console.error('Could not save the logged-in user', error)
  }
}

function clearSavedUser() {
  try {
    localStorage.removeItem(SAVED_USER_KEY)
  } catch (error) {
    console.error('Could not clear the saved user', error)
  }
}

function withoutPassword(user) {
  const safeUser = { ...user }
  delete safeUser.password
  return safeUser
}

async function loadUsersByEmail(email) {
  try {
    return await loadFromServer(
      `/users?email=${encodeURIComponent(normalizeEmail(email))}`,
    )
  } catch {
    throw new Error(SERVER_OFF_MESSAGE)
  }
}

const userSlice = createSlice({
  name: 'user',
  initialState: {
    currentUser: loadSavedUser(),
  },
  reducers: {
    currentUserSet(state, action) {
      state.currentUser = action.payload
      saveUserToStorage(action.payload)
    },
    currentUserUpdated(state, action) {
      if (!state.currentUser) return
      state.currentUser = { ...state.currentUser, ...action.payload }
      saveUserToStorage(state.currentUser)
    },
    currentUserCleared(state) {
      state.currentUser = null
      clearSavedUser()
    },
  },
})

const userActions = userSlice.actions

export const userReducer = userSlice.reducer

export const selectCurrentUser = (state) => state.user.currentUser

export async function login(dispatch, email, password) {
  const matchingUsers = await loadUsersByEmail(email)
  const user = matchingUsers[0]
  if (!user || user.password !== password) {
    throw new Error('Invalid email or password.')
  }
  const safeUser = withoutPassword(user)
  dispatch(userActions.currentUserSet(safeUser))
  return safeUser
}

export async function register(dispatch, form) {
  const email = normalizeEmail(form.email)
  const existingUsers = await loadUsersByEmail(email)
  if (existingUsers.length > 0) {
    throw new Error(
      'An account with this email already exists. Please log in.',
    )
  }

  let createdUser
  try {
    createdUser = await saveToServer('/users', {
      id: `user-${Date.now()}`,
      name: form.name.trim(),
      email,
      phone: form.phone.trim(),
      password: form.password,
      role: form.role,
      savedPropertyIds: [],
    })
  } catch {
    throw new Error(SERVER_OFF_MESSAGE)
  }

  const safeUser = withoutPassword(createdUser)
  dispatch(userActions.currentUserSet(safeUser))
  return safeUser
}

export function saveProfile(dispatch, currentUser, changes) {
  dispatch(userActions.currentUserUpdated(changes))
  return saveSafely(
    () =>
      updateOnServer(`/users/${currentUser.id}`, {
        ...currentUser,
        ...changes,
      }),
    'Could not save profile to JSON Server',
  )
}

export function logout(dispatch) {
  dispatch(userActions.currentUserCleared())
}

export function setSavedPropertyIds(dispatch, propertyIds) {
  dispatch(userActions.currentUserUpdated({ savedPropertyIds: propertyIds }))
}
