'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { ApiResponse, PaginatedResponse } from '@/types'

interface UseApiOptions {
    enabled?: boolean
    retry?: number
    staleTime?: number
    cacheTime?: number
}

interface ApiRequestConfig {
    method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH'
    headers?: Record<string, string>
    body?: any
}

class ApiError extends Error {
    status: number
    data: any

    constructor(message: string, status: number, data: any) {
        super(message)
        this.status = status
        this.data = data
        this.name = 'ApiError'
    }
}

const apiRequest = async <T>(
    url: string,
    config: ApiRequestConfig = {}
): Promise<ApiResponse<T>> => {
    const { method = 'GET', headers = {}, body } = config

    const requestConfig: RequestInit = {
        method,
        headers: {
            'Content-Type': 'application/json',
            ...headers,
        },
    }

    if (body && method !== 'GET') {
        requestConfig.body = JSON.stringify(body)
    }

    const response = await fetch(url, requestConfig)
    const data = await response.json()

    if (!response.ok) {
        throw new ApiError(
            data.message || 'An error occurred',
            response.status,
            data
        )
    }

    return data
}

export const useApi = <T>(
    url: string,
    options: UseApiOptions = {}
) => {
    return useQuery({
        queryKey: [url],
        queryFn: () => apiRequest<T>(url),
        enabled: options.enabled,
        retry: options.retry ?? 3,
        staleTime: options.staleTime ?? 5 * 60 * 1000, // 5 minutes
        gcTime: options.cacheTime ?? 10 * 60 * 1000, // 10 minutes
    })
}

export const usePaginatedApi = <T>(
    url: string,
    page: number = 1,
    limit: number = 10,
    options: UseApiOptions = {}
) => {
    const paginatedUrl = `${url}?page=${page}&limit=${limit}`

    return useQuery({
        queryKey: [url, page, limit],
        queryFn: () => apiRequest<PaginatedResponse<T>>(paginatedUrl),
        enabled: options.enabled,
        retry: options.retry ?? 3,
        staleTime: options.staleTime ?? 5 * 60 * 1000,
        gcTime: options.cacheTime ?? 10 * 60 * 1000,
    })
}

export const useApiMutation = <TData, TVariables>(
    url: string,
    method: 'POST' | 'PUT' | 'DELETE' | 'PATCH' = 'POST',
    options: {
        onSuccess?: (data: ApiResponse<TData>) => void
        onError?: (error: ApiError) => void
        invalidateQueries?: string[]
    } = {}
) => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (variables: TVariables) =>
            apiRequest<TData>(url, { method, body: variables }),
        onSuccess: (data) => {
            options.onSuccess?.(data)
            // Invalidate and refetch related queries
            if (options.invalidateQueries) {
                options.invalidateQueries.forEach(queryKey => {
                    queryClient.invalidateQueries({ queryKey: [queryKey] })
                })
            }
        },
        onError: (error: ApiError) => {
            options.onError?.(error)
        },
    })
}

// Specialized hooks for common operations
export const useCreateMutation = <TData, TVariables>(
    url: string,
    options?: {
        onSuccess?: (data: ApiResponse<TData>) => void
        onError?: (error: ApiError) => void
        invalidateQueries?: string[]
    }
) => {
    return useApiMutation<TData, TVariables>(url, 'POST', options)
}

export const useUpdateMutation = <TData, TVariables>(
    url: string,
    options?: {
        onSuccess?: (data: ApiResponse<TData>) => void
        onError?: (error: ApiError) => void
        invalidateQueries?: string[]
    }
) => {
    return useApiMutation<TData, TVariables>(url, 'PUT', options)
}

export const useDeleteMutation = <TData>(
    url: string,
    options?: {
        onSuccess?: (data: ApiResponse<TData>) => void
        onError?: (error: ApiError) => void
        invalidateQueries?: string[]
    }
) => {
    return useApiMutation<TData, void>(url, 'DELETE', options)
} 