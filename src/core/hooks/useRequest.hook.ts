import type { ErrorResponse, RequestOptions } from 'core/types/request.type'
import { useCallback } from 'react'

type UseRequest = {
  GET: <TResponse>(url: string, options?: RequestOptions) => Promise<TResponse | ErrorResponse>
  POST: <TBody, TResponse>(
    url: string,
    body: TBody,
    options?: RequestOptions,
  ) => Promise<TResponse | ErrorResponse>
  PUT: <TBody, TResponse>(
    url: string,
    body: TBody,
    options?: RequestOptions,
  ) => Promise<TResponse | ErrorResponse>
  PATCH: <TBody, TResponse>(
    url: string,
    body: TBody,
    options?: RequestOptions,
  ) => Promise<TResponse | ErrorResponse>
  DELETE: <TResponse>(url: string, options?: RequestOptions) => Promise<TResponse | ErrorResponse>
}

export const useRequest = (): UseRequest => {
  const GET = useCallback(
    async <TResponse>(
      url: string,
      options?: RequestOptions,
    ): Promise<TResponse | ErrorResponse> => {
      try {
        const response = await fetch(url, {
          method: 'GET',
          headers: {
            ...options?.headers,
          },
        })
        const data = (await response.json()) as TResponse
        return data
      } catch (error) {
        console.error('Error:', error)
        return error as ErrorResponse
      }
    },
    [],
  )

  const POST = useCallback(
    async <TBody, TResponse>(
      url: string,
      body: TBody,
      options?: RequestOptions,
    ): Promise<TResponse | ErrorResponse> => {
      try {
        const response = await fetch(url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...options?.headers,
          },
          body: JSON.stringify(body),
        })
        const data = (await response.json()) as TResponse
        return data
      } catch (error) {
        console.error('Error:', error)
        return error as ErrorResponse
      }
    },
    [],
  )

  const PUT = useCallback(
    async <TBody, TResponse>(
      url: string,
      body: TBody,
      options?: RequestOptions,
    ): Promise<TResponse | ErrorResponse> => {
      try {
        const response = await fetch(url, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            ...options?.headers,
          },
          body: JSON.stringify(body),
        })
        const data = (await response.json()) as TResponse
        return data
      } catch (error) {
        console.error('Error:', error)
        return error as ErrorResponse
      }
    },
    [],
  )

  const PATCH = useCallback(
    async <TBody, TResponse>(
      url: string,
      body: TBody,
      options?: RequestOptions,
    ): Promise<TResponse | ErrorResponse> => {
      try {
        const response = await fetch(url, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            ...options?.headers,
          },
          body: JSON.stringify(body),
        })
        const data = (await response.json()) as TResponse
        return data
      } catch (error) {
        console.error('Error:', error)
        return error as ErrorResponse
      }
    },
    [],
  )

  const DELETE = useCallback(
    async <TResponse>(
      url: string,
      options?: RequestOptions,
    ): Promise<TResponse | ErrorResponse> => {
      try {
        const response = await fetch(url, {
          method: 'DELETE',
          headers: {
            ...options?.headers,
          },
        })
        const data = (await response.json()) as TResponse
        return data
      } catch (error) {
        console.error('Error:', error)
        return error as ErrorResponse
      }
    },
    [],
  )

  return { GET, POST, PUT, PATCH, DELETE }
}
