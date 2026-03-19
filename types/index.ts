// 공통 타입 정의

// API 응답 형식
export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

// 페이지네이션 정보
export interface PaginationInfo {
  page: number
  pageSize: number
  total: number
  totalPages: number
}

// 목록 응답
export interface ListResponse<T> {
  items: T[]
  pagination: PaginationInfo
}

// 사용자 정보 (예시)
export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  createdAt: Date
}

// 에러 응답
export interface ErrorResponse {
  code: string
  message: string
  details?: Record<string, unknown>
}
