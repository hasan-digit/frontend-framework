'use client'

import { useEffect, useRef, useState } from 'react'
import { io, Socket } from 'socket.io-client'

interface UseSocketOptions {
    url?: string
    autoConnect?: boolean
    auth?: Record<string, any>
}

interface SocketState {
    connected: boolean
    error: string | null
    reconnecting: boolean
}

export const useSocket = (options: UseSocketOptions = {}) => {
    const {
        url = process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:3001',
        autoConnect = true,
        auth
    } = options

    const socketRef = useRef<Socket | null>(null)
    const [state, setState] = useState<SocketState>({
        connected: false,
        error: null,
        reconnecting: false,
    })

    useEffect(() => {
        if (!autoConnect) return

        // Create socket connection
        socketRef.current = io(url, {
            auth,
            autoConnect: true,
        })

        const socket = socketRef.current

        // Connection event handlers
        socket.on('connect', () => {
            setState(prev => ({
                ...prev,
                connected: true,
                error: null,
                reconnecting: false,
            }))
        })

        socket.on('disconnect', (reason) => {
            setState(prev => ({
                ...prev,
                connected: false,
                error: reason,
                reconnecting: false,
            }))
        })

        socket.on('connect_error', (error) => {
            setState(prev => ({
                ...prev,
                connected: false,
                error: error.message,
                reconnecting: false,
            }))
        })

        socket.on('reconnect_attempt', () => {
            setState(prev => ({
                ...prev,
                reconnecting: true,
                error: null,
            }))
        })

        socket.on('reconnect', () => {
            setState(prev => ({
                ...prev,
                connected: true,
                error: null,
                reconnecting: false,
            }))
        })

        // Cleanup on unmount
        return () => {
            socket.disconnect()
            socketRef.current = null
        }
    }, [url, autoConnect, auth])

    const connect = () => {
        if (!socketRef.current) {
            socketRef.current = io(url, { auth })
        }
        socketRef.current.connect()
    }

    const disconnect = () => {
        socketRef.current?.disconnect()
    }

    const emit = (event: string, data?: any) => {
        socketRef.current?.emit(event, data)
    }

    const on = (event: string, callback: (...args: any[]) => void) => {
        socketRef.current?.on(event, callback)

        // Return cleanup function
        return () => {
            socketRef.current?.off(event, callback)
        }
    }

    const off = (event: string, callback?: (...args: any[]) => void) => {
        socketRef.current?.off(event, callback)
    }

    return {
        socket: socketRef.current,
        connected: state.connected,
        error: state.error,
        reconnecting: state.reconnecting,
        connect,
        disconnect,
        emit,
        on,
        off,
    }
}

// Specialized hook for listening to specific events
export const useSocketEvent = <T>(
    event: string,
    callback: (data: T) => void,
    deps: any[] = []
) => {
    const { on } = useSocket()

    useEffect(() => {
        const cleanup = on(event, callback)
        return cleanup
    }, [event, ...deps])
}

// Hook for real-time data updates
export const useRealtimeData = <T>(
    event: string,
    initialData?: T
) => {
    const [data, setData] = useState<T | undefined>(initialData)
    const { on } = useSocket()

    useEffect(() => {
        const cleanup = on(event, (newData: T) => {
            setData(newData)
        })
        return cleanup
    }, [event])

    return data
} 