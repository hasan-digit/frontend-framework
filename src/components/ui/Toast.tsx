'use client'

import React from 'react'
import { Toaster, toast } from 'react-hot-toast'
import { CheckCircle, XCircle, AlertCircle, Info, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { NotificationProps } from '@/types'

// Custom toast component
const CustomToast = ({
    type,
    title,
    message,
    onDismiss
}: {
    type: 'success' | 'error' | 'warning' | 'info'
    title: string
    message: string
    onDismiss: () => void
}) => {
    const icons = {
        success: CheckCircle,
        error: XCircle,
        warning: AlertCircle,
        info: Info,
    }

    const colors = {
        success: 'text-green-500',
        error: 'text-red-500',
        warning: 'text-yellow-500',
        info: 'text-blue-500',
    }

    const Icon = icons[type]

    return (
        <div className="flex items-start space-x-3 p-4 bg-background border rounded-lg shadow-lg max-w-md">
            <Icon className={cn('h-5 w-5 mt-0.5 flex-shrink-0', colors[type])} />
            <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">{title}</p>
                <p className="text-sm text-muted-foreground mt-1">{message}</p>
            </div>
            <button
                onClick={onDismiss}
                className="text-muted-foreground hover:text-foreground transition-colors"
            >
                <X className="h-4 w-4" />
            </button>
        </div>
    )
}

// Toast functions
export const showToast = {
    success: (title: string, message?: string) => {
        toast.custom((t) => (
            <CustomToast
                type="success"
                title={title}
                message={message || ''}
                onDismiss={() => toast.dismiss(t.id)}
            />
        ))
    },

    error: (title: string, message?: string) => {
        toast.custom((t) => (
            <CustomToast
                type="error"
                title={title}
                message={message || ''}
                onDismiss={() => toast.dismiss(t.id)}
            />
        ))
    },

    warning: (title: string, message?: string) => {
        toast.custom((t) => (
            <CustomToast
                type="warning"
                title={title}
                message={message || ''}
                onDismiss={() => toast.dismiss(t.id)}
            />
        ))
    },

    info: (title: string, message?: string) => {
        toast.custom((t) => (
            <CustomToast
                type="info"
                title={title}
                message={message || ''}
                onDismiss={() => toast.dismiss(t.id)}
            />
        ))
    },

    promise: <T,>(
        promise: Promise<T>,
        {
            loading,
            success,
            error,
        }: {
            loading: string
            success: string | ((data: T) => string)
            error: string | ((err: any) => string)
        }
    ) => {
        return toast.promise(promise, {
            loading,
            success,
            error,
        })
    },
}

// Toaster component
export interface ToasterProps {
    position?: 'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right'
    reverseOrder?: boolean
    gutter?: number
    containerClassName?: string
    toastOptions?: {
        duration?: number
        style?: React.CSSProperties
        className?: string
    }
}

export const ToastProvider: React.FC<ToasterProps> = ({
    position = 'top-right',
    reverseOrder = false,
    gutter = 8,
    containerClassName,
    toastOptions = {},
}) => {
    return (
        <Toaster
            position={position}
            reverseOrder={reverseOrder}
            gutter={gutter}
            containerClassName={containerClassName}
            toastOptions={{
                duration: 4000,
                style: {
                    background: 'transparent',
                    boxShadow: 'none',
                    padding: 0,
                    margin: 0,
                },
                ...toastOptions,
            }}
        />
    )
}

// Hook for using toast
export const useToast = () => {
    return {
        toast: showToast,
        dismiss: toast.dismiss,
        remove: toast.remove,
    }
} 