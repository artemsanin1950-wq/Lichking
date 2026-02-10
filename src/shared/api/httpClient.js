import axios from 'axios'

export const API_BASE_URL = 'https://jsonplaceholder.typicode.com'

export const httpClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
})


