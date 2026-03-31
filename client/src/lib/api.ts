const BASE_URL = '/api'

function getToken(): string | null {
  return localStorage.getItem('token')
}

async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getToken()
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> || {}),
  }
  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }

  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers,
  })

  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: res.statusText }))
    throw new Error(err.error || 'Request failed')
  }

  return res.json()
}

export const api = {
  login: (email: string, password: string) =>
    request<{ token: string; user: User }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  register: (name: string, email: string, password: string) =>
    request<{ token: string; user: User }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    }),

  getMe: () => request<User>('/me'),

  updateMe: (data: Partial<{ name: string; email: string; currentPassword: string; newPassword: string }>) =>
    request<User>('/me', { method: 'PUT', body: JSON.stringify(data) }),

  deleteMe: () => request<{ message: string }>('/me', { method: 'DELETE' }),

  getAnalytics: (range = 30) => request<AnalyticsRow[]>(`/analytics?range=${range}`),

  getAnalyticsSummary: () => request<AnalyticsSummary>('/analytics/summary'),

  getSubscription: () => request<Subscription>('/subscription'),

  updateSubscription: (plan: string) =>
    request<Subscription>('/subscription', { method: 'PUT', body: JSON.stringify({ plan }) }),
}

export interface User {
  id: number
  email: string
  name: string
  role: string
  createdAt?: string
}

export interface AnalyticsRow {
  id: number
  userId: number
  date: string
  visits: number
  conversions: number
  revenue: number
  churnRate: number
}

export interface AnalyticsSummary {
  totalRevenue: number
  activeUsers: number
  conversionRate: number
  churnRate: number
  revenueTrend: number
  usersTrend: number
  conversionTrend: number
  churnTrend: number
}

export interface Subscription {
  id?: number
  userId?: number
  plan: 'free' | 'pro' | 'business'
  status: string
  currentPeriodEnd?: string
}
