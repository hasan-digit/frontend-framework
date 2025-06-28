export interface User {
    id: string
    email: string
    name: string
    role: 'admin' | 'user' | 'moderator'
    avatar?: string
    createdAt: Date
    updatedAt: Date
}

export interface Product {
    id: string
    name: string
    description: string
    price: number
    category: string
    imageUrl: string
    stock: number
    featured: boolean
    createdAt: Date
    updatedAt: Date
}

export interface ApiResponse<T> {
    data: T
    message: string
    success: boolean
    error?: string
}

export interface PaginatedResponse<T> {
    data: T[]
    pagination: {
        page: number
        limit: number
        total: number
        totalPages: number
    }
}

export interface LoadingState {
    isLoading: boolean
    error: string | null
}

export interface FormFieldProps {
    label: string
    name: string
    required?: boolean
    error?: string
    disabled?: boolean
}

export interface NavItem {
    label: string
    href: string
    icon?: React.ComponentType<{ className?: string }>
    children?: NavItem[]
    roles?: User['role'][]
}

export interface ThemeContextType {
    theme: 'light' | 'dark'
    toggleTheme: () => void
}

export interface NotificationProps {
    id: string
    type: 'success' | 'error' | 'warning' | 'info'
    title: string
    message: string
    duration?: number
    action?: {
        label: string
        onClick: () => void
    }
}

export type ButtonVariant = 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link'
export type ButtonSize = 'default' | 'sm' | 'lg' | 'icon'

export type InputVariant = 'default' | 'filled' | 'outlined'
export type InputSize = 'sm' | 'default' | 'lg' 