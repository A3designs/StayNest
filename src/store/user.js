import { createSlice } from '@reduxjs/toolkit'
import { saveSafely, updateUser } from '../service/allAPI.js'

const SAVED_USER_KEY = 'staynest-current-user'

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
  if (!user) return null
  const safeUser = { ...user }
  delete safeUser.password
  return safeUser
}

const userSlice = createSlice({
  name: 'user',
  initialState: {
    currentUser: loadSavedUser(),
  },
  reducers: {
    userSet(state, action) {
      state.currentUser = withoutPassword(action.payload)
      if (state.currentUser) saveUserToStorage(state.currentUser)
      else clearSavedUser()
    },
    userUpdated(state, action) {
      if (!state.currentUser) return
      state.currentUser = { ...state.currentUser, ...action.payload }
      saveUserToStorage(state.currentUser)
    },
    userCleared(state) {
      state.currentUser = null
      clearSavedUser()
    },
  },
})

export const { userSet, userUpdated, userCleared } = userSlice.actions
export const userReducer = userSlice.reducer

export const selectCurrentUser = (state) => state.user.currentUser

export function saveProfile(dispatch, currentUser, changes) {
  dispatch(userUpdated(changes))
  return saveSafely(
    () => updateUser(currentUser.id, { ...currentUser, ...changes }),
    'Could not save profile to JSON Server',
  )
}

export function logout(dispatch) {
  dispatch(userCleared())
}

export function setSavedPropertyIds(dispatch, propertyIds) {
  dispatch(userUpdated({ savedPropertyIds: propertyIds }))
}
