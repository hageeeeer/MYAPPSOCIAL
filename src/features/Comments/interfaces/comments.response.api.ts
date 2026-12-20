export interface CommentResponse {
  data: Data
  status: number
  statusText: string
  headers: Headers
  config: Config
  request: Request
  duration: number
}

export interface Data {
  success: boolean
  message: string
  data: Data2
  meta: Meta
}

export interface Data2 {
  comments: Comment[]
}

export interface Comment {
  _id: string
  content: string
  commentCreator: CommentCreator
  post: string
  parentComment: any
  likes: any[]
  createdAt: string
  repliesCount: number
}

export interface CommentCreator {
  _id: string
  name: string
  username: string
  photo: string
}

export interface Meta {
  pagination: Pagination
}

export interface Pagination {
  currentPage: number
  limit: number
  total: number
  numberOfPages: number
}

export interface Headers {
  "content-type": string
}

export interface Config {
  transitional: Transitional
  adapter: string[]
  transformRequest: any[]
  transformResponse: any[]
  timeout: number
  xsrfCookieName: string
  xsrfHeaderName: string
  maxContentLength: number
  maxBodyLength: number
  env: Env
  headers: Headers2
  method: string
  url: string
  allowAbsoluteUrls: boolean
}

export interface Transitional {
  silentJSONParsing: boolean
  forcedJSONParsing: boolean
  clarifyTimeoutError: boolean
  legacyInterceptorReqResOrdering: boolean
  advertiseZstdAcceptEncoding: boolean
  validateStatusUndefinedResolves: boolean
  encodeBasicAuthUsername: boolean
}

export interface Env {}

export interface Headers2 {
  Accept: string
  AUTHORIZATION: string
}

export interface Request {}
