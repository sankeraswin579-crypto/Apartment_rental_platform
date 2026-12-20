import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000'
})

// Attach JWT token to every request
api.interceptors.request.use(config => {
  const token = localStorage.getItem('token')

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

// Handle authentication errors
api.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')

      if (window.location.pathname !== '/login') {
        window.location.href = '/login'
      }
    }

    return Promise.reject(error)
  }
)

// Gemini-powered property description
export interface DescribePropertyInput {
  title?: string
  city: string
  area: string
  price: number
  bedrooms: number
  keywords: string[]
}

export interface DescribePropertyResponse {
  description: string
  source: 'gemini' | 'template_fallback'
}

export const generatePropertyDescription = async (
  data: DescribePropertyInput
): Promise<DescribePropertyResponse> => {
  const response = await api.post<DescribePropertyResponse>(
    '/api/ai/describe',
    data
  )

  return response.data
}

export default api