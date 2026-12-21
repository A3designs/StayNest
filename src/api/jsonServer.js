import axios from 'axios'

const server = axios.create({
  baseURL: 'http://localhost:3001',
  headers: { 'Content-Type': 'application/json' },
})

export async function loadFromServer(path) {
  const response = await server.get(path)
  return response.data
}

export async function saveToServer(path, data) {
  const response = await server.post(path, data)
  return response.data
}

export async function updateOnServer(path, data) {
  const response = await server.patch(path, data)
  return response.data
}

export async function deleteFromServer(path) {
  const response = await server.delete(path)
  return response.data
}

export async function saveSafely(request, errorMessage) {
  try {
    await request()
  } catch (error) {
    console.error(errorMessage, error)
  }
}
