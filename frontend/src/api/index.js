import axios from 'axios'

const api = axios.create({ baseURL: '/api' })

export const getHealthScore = (data) => api.post('/health-score', data)
