import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/',
  withCredentials: true, // required: backend auth uses an httpOnly-style cookie, not a bearer token
})

export default api
