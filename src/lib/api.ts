import api from './axios'
import Cookies from 'js-cookie'
import type {
  APIResponse,
  TokenResponse,
  SignupPayload,
  ForgotPasswordPayload,
  ResetPasswordPayload,
  User,
  PaginatedResponse,
  Topic,
  TopicSelectPayload,
  Insight,
  InsightDetail,
  TrendingInsightsResponse,
  TopicTrendingHistory,
  InsightFilterParams,
  Notification,
  UserExtendedProfile,
  UserProfileData,
} from '@/types'

// ==================== API Error ====================
export class APIError extends Error {
  status: number
  errors?: Record<string, string[]>

  constructor(message: string, status: number, errors?: Record<string, string[]>) {
    super(message)
    this.name = 'APIError'
    this.status = status
    this.errors = errors
  }
}

function handleError(err: unknown): never {
  if (err && typeof err === 'object' && 'response' in err) {
    const axiosErr = err as { response: { data: { message?: string; detail?: string; errors?: Record<string, string[]> }; status: number } }
    const data = axiosErr.response.data
    throw new APIError(
      data.message || data.detail || `Request failed: ${axiosErr.response.status}`,
      axiosErr.response.status,
      data.errors
    )
  }
  throw err
}

// ==================== Auth ====================
export async function apiSignup(payload: SignupPayload): Promise<APIResponse<User>> {
  try {
    const { data } = await api.post<APIResponse<User>>('/auth/signup/local', payload)
    return data
  } catch (e) { handleError(e) }
}

export async function apiLogin(email: string, password: string): Promise<TokenResponse> {
  try {
    const body = new URLSearchParams()
    body.append('username', email)
    body.append('password', password)
    const { data } = await api.post<TokenResponse>('/auth/login/local', body, {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    })
    Cookies.set('access_token', data.access_token, { expires: 1 / 24 })
    return data
  } catch (e) { handleError(e) }
}

export async function apiLogout(): Promise<void> {
  try {
    await api.post('/auth/logout/')
  } catch { /* best-effort */ } finally {
    Cookies.remove('access_token')
  }
}

export async function apiForgotPassword(payload: ForgotPasswordPayload): Promise<APIResponse> {
  try {
    const { data } = await api.post<APIResponse>('/auth/forget-password', payload)
    return data
  } catch (e) { handleError(e) }
}

export async function apiResetPassword(payload: ResetPasswordPayload): Promise<APIResponse> {
  try {
    const { data } = await api.post<APIResponse>('/auth/reset-password', payload)
    return data
  } catch (e) { handleError(e) }
}

// ==================== User ====================
export async function apiGetProfile(): Promise<{ me: string }> {
  try {
    const { data } = await api.get<{ me: string }>('/users/profile')
    return data
  } catch (e) { handleError(e) }
}

// ==================== Topics ====================
export async function apiGetActiveTopics(page = 1, pageSize = 50): Promise<APIResponse<PaginatedResponse<Topic>>> {
  try {
    const { data } = await api.get<APIResponse<PaginatedResponse<Topic>>>(
      `/topic/active?page=${page}&page_size=${pageSize}`
    )
    return data
  } catch (e) { handleError(e) }
}

export async function apiSelectTopics(payload: TopicSelectPayload): Promise<APIResponse<Topic[]>> {
  try {
    const { data } = await api.post<APIResponse<Topic[]>>('/topic/select', payload)
    return data
  } catch (e) { handleError(e) }
}

export async function apiGetTopicById(id: string): Promise<APIResponse<Topic>> {
  try {
    const { data } = await api.get<APIResponse<Topic>>(`/topic/${id}`)
    return data
  } catch (e) { handleError(e) }
}

// ==================== Insights ====================
export async function apiGetTrendingInsights(
  topicId?: string,
  limit = 20
): Promise<APIResponse<TrendingInsightsResponse>> {
  try {
    let url = `/insights/trending?limit=${limit}`
    if (topicId) url += `&topic_id=${topicId}`
    const { data } = await api.get<APIResponse<TrendingInsightsResponse>>(url)
    return data
  } catch (e) { handleError(e) }
}

export async function apiGetInsights(
  params: InsightFilterParams
): Promise<APIResponse<PaginatedResponse<Insight>>> {
  try {
    const p = new URLSearchParams()
    if (params.topic_id) p.set('topic_id', params.topic_id)
    if (params.sentiment) p.set('sentiment', params.sentiment)
    if (params.is_trending !== undefined) p.set('is_trending', String(params.is_trending))
    if (params.time_range) p.set('time_range', params.time_range)
    if (params.page) p.set('page', String(params.page))
    if (params.item_size) p.set('item_size', String(params.item_size))
    const { data } = await api.get<APIResponse<PaginatedResponse<Insight>>>(`/insights/?${p.toString()}`)
    return data
  } catch (e) { handleError(e) }
}

export async function apiGetInsightDetail(id: string): Promise<APIResponse<InsightDetail>> {
  try {
    const { data } = await api.get<APIResponse<InsightDetail>>(`/insights/${id}`)
    return data
  } catch (e) { handleError(e) }
}

export async function apiGenerateAISummary(
  insightId: string
): Promise<APIResponse<{ summary?: string; task_id?: string; status?: string; from_cache?: boolean }>> {
  try {
    const { data } = await api.post<APIResponse<{ summary?: string; task_id?: string; status?: string; from_cache?: boolean }>>(
      `/insights/${insightId}/summary`
    )
    return data
  } catch (e) { handleError(e) }
}

export async function apiGetTrendingHistory(
  topicId: string,
  hours = 24
): Promise<APIResponse<TopicTrendingHistory[]>> {
  try {
    const { data } = await api.get<APIResponse<TopicTrendingHistory[]>>(
      `/insights/trending/history/${topicId}?hours=${hours}`
    )
    return data
  } catch (e) { handleError(e) }
}

export async function apiGetInsightEngagementHistory(
  insightId: string
): Promise<APIResponse<{timestamp:string,estimated_views:number,trending_score:number}[]>> {
  try {
    const { data } = await api.get<APIResponse<{timestamp:string,estimated_views:number,trending_score:number}[]>>(
      `/insights/${insightId}/engagement-history`
    )
    return data
  } catch (e) { handleError(e) }
}

// ==================== Notifications ====================
export async function apiGetNotifications(unreadOnly = false): Promise<APIResponse<Notification[]>> {
  try {
    const { data } = await api.get<APIResponse<Notification[]>>(`/notifications/?unread_only=${unreadOnly}`)
    return data
  } catch (e) { handleError(e) }
}

export async function apiMarkNotificationRead(id: string): Promise<APIResponse> {
  try {
    const { data } = await api.put<APIResponse>(`/notifications/${id}/read`)
    return data
  } catch (e) { handleError(e) }
}

export async function apiMarkAllNotificationsRead(): Promise<APIResponse> {
  try {
    const { data } = await api.put<APIResponse>('/notifications/read-all')
    return data
  } catch (e) { handleError(e) }
}

// ==================== Extended Profile ====================
export async function apiGetMyProfile(): Promise<APIResponse<UserExtendedProfile>> {
  try {
    const { data } = await api.get<APIResponse<UserExtendedProfile>>('/users/profile')
    return data
  } catch (e) { handleError(e) }
}

export async function apiUpdateProfile(payload: Partial<UserProfileData>): Promise<APIResponse<UserProfileData>> {
  try {
    const { data } = await api.put<APIResponse<UserProfileData>>('/users/profile', payload)
    return data
  } catch (e) { handleError(e) }
}
