const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000'

export class ApiError extends Error {
  statusCode?: number

  constructor(message: string, statusCode?: number) {
    super(message)
    this.statusCode = statusCode
  }
}

export class ApiClient {
  baseUrl: string

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl
  }

  // Adds query params to the URL if needed
  buildUrl(endpoint: string, params?: Record<string, any>) {
    let url = `${this.baseUrl}${endpoint}`
    if (params) {
      const query = new URLSearchParams(params as Record<string, string>)
      url += `?${query.toString()}`
    }
    return url
  }

  async get<T = any>(endpoint: string, options: any = {}): Promise<T> {
    const url = this.buildUrl(endpoint, options.params)
    try {
      const res = await fetch(url, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
        },
      })
      if (!res.ok) throw new ApiError(res.statusText, res.status)
      return res.json()
    } catch (err) {
      console.error('GET request failed:', err)
      throw err
    }
  }

  async post<T = any>(endpoint: string, data?: any, options: any = {}): Promise<T> {
    const url = this.buildUrl(endpoint, options.params)
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: data ? JSON.stringify(data) : undefined,
      })
      if (!res.ok) throw new ApiError(res.statusText, res.status)
      return res.json()
    } catch (err) {
      console.error('POST request failed:', err)
      throw err
    }
  }

  async put<T = any>(endpoint: string, data?: any, options: any = {}): Promise<T> {
    const url = this.buildUrl(endpoint, options.params)
    try {
      const res = await fetch(url, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: data ? JSON.stringify(data) : undefined,
      })
      if (!res.ok) throw new ApiError(res.statusText, res.status)
      return res.json()
    } catch (err) {
      console.error('PUT request failed:', err)
      throw err
    }
  }

  async delete<T = any>(endpoint: string, options: any = {}): Promise<T | undefined> {
    const url = this.buildUrl(endpoint, options.params)
    const res = await fetch(url, { method: 'DELETE' })

    if (!res.ok) throw new ApiError(res.statusText, res.status)

    // ✅ No content case (204 or empty body)
    if (res.status === 204 || res.headers.get('content-length') === '0') {
        return undefined;
    }

    const text = await res.text()
    return text ? JSON.parse(text) : undefined
   }
}

export const apiClient = new ApiClient(API_BASE_URL)
