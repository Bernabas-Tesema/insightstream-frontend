// ==================== API Response Types ====================
export interface APIResponse<T = unknown> {
  success: boolean
  message: string
  errors?: Record<string, string[]> | null
  data?: T | null
  meta?: Record<string, unknown> | null
}

export interface PaginationMeta {
  page: number
  item_size: number
  total_items: number
  total_pages: number
}

export interface PaginatedResponse<T> {
  items: T[]
  meta: PaginationMeta
}

// ==================== Auth Types ====================
export interface TokenResponse {
  access_token: string
  token_type: string
}

export interface SignupPayload {
  email: string
  full_name: string
  password: string
}

export interface LoginPayload {
  username: string // OAuth2 form uses "username" for email
  password: string
}

export interface ForgotPasswordPayload {
  email: string
}

export interface ResetPasswordPayload {
  new_password: string
  code: string
}

// ==================== User Types ====================
export interface User {
  id: string
  email: string
  full_name: string | null
  role_id: string
  created_at: string
}

export interface UserProfileData {
  allow_email: boolean
  bio: string | null
  company: string | null
  job_title: string | null
  updated_at?: string | null
}

export interface UserExtendedProfile {
  id: string
  email: string
  full_name: string | null
  role: string | null
  created_at: string | null
  topics: { id: string; name: string }[]
  profile: UserProfileData
}

export interface UserProfile {
  me: string
}

export interface DecodedToken {
  sub: string
  role: string
  permissions: string[]
  type: string
  full_name?: string
  exp: number
  iat: number
}

// ==================== Topic Types ====================
export interface Topic {
  id: string
  name: string
  created_at: string
  is_active: boolean
}

export interface TopicSelectPayload {
  ids: string[]
}

// ==================== Insight Types ====================
export type SentimentEnum = 'Good' | 'Bad' | 'Neither'

export interface Insight {
  id: string
  title: string
  summary: string | null
  url: string
  topic_id: string
  source_id: string
  sentiment: SentimentEnum
  estimated_views: number
  trending_score: number
  is_trending: boolean
  source_count: number
  published_at: string
  created_at: string
}

export interface InsightDetail extends Insight {
  ai_summary?: string | null
}

export interface TrendingInsightsResponse {
  insights: Insight[]
  total_trending: number
  updated_at: string
}

export interface TopicTrendingHistory {
  hour: string
  max_trending_score: number
  avg_views: number
  article_count: number
}

// ==================== Notification Types ====================
export interface Notification {
  id: string
  title: string
  message: string
  type: string
  reference_id: string | null
  is_read: boolean
  created_at: string
}

// ==================== Alert Types ====================
export type AlertType =
  | 'trending_spike'
  | 'negative_sentiment'
  | 'ai_summary_ready'
  | 'scheduled_report'

export interface Alert {
  id: string
  user_id: string
  insight_id: string | null
  type: AlertType
  title: string
  message: string
  is_read: boolean
  created_at: string
}

// ==================== Source Types ====================
export interface Source {
  id: string
  name: string
  link: string
  logo_url: string | null
  topic_id: string
  is_active: boolean
  created_at: string
  updated_at: string
}

// ==================== Filter Params ====================
export interface InsightFilterParams {
  topic_id?: string
  sentiment?: string
  is_trending?: boolean
  time_range?: '24h' | '7d' | '30d' | 'all'
  page?: number
  item_size?: number
}
