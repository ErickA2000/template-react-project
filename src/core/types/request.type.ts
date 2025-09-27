export type RequestOptions = {
  headers?: HeadersInit
}

export type GeneralResponse<T> = {
  data?: T
  error?: Error | ErrorResponse
}

export type ErrorResponse = {
  message: string
  statusCode: number
}
