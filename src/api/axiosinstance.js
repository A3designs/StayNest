import axios from 'axios'

const axiosInstance = axios.create({
  baseURL: 'http://localhost:3001',
  timeout: 7000,
})

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const status = error.response.status
      if (status === 401) {
        console.error('Unauthorized access - Redirect to login page- 401')
      } else if (status === 404) {
        console.error('API not found - 404')
      } else if (status === 500) {
        console.error('Something went wrong.. try again later - 500')
      } else {
        console.error('Error:', error.message)
      }
    } else if (error.request) {
      console.error('No response from server')
    } else {
      console.error('Error:', error.message)
    }

    return Promise.reject(error)
  },
)

export default axiosInstance
