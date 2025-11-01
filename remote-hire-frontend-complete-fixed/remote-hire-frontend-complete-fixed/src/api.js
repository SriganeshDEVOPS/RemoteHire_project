import axios from 'axios'
const API = axios.create({
  baseURL: 'http://localhost:8080/api',
  headers: { 'Content-Type': 'application/json' }
})
export const authRegister = (payload) => API.post('/auth/register', payload).then(r=>r.data)
export const authLogin = (payload) => API.post('/auth/login', payload).then(r=>r.data)
export const fetchJobs = () => API.get('/jobs').then(r=>r.data)
export const createJob = (payload) => API.post('/jobs', payload).then(r=>r.data)