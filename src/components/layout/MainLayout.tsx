'use client'

import React, { useState } from 'react'
import { Navbar } from './Navbar'
import { Sidebar } from './Sidebar'
import { ErrorBoundary } from '@/components/ui/ErrorBoundary'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { cn } from '@/lib/utils'
import { NavItem, User } from '@/types'

export interface MainLayoutProps {
    children: React.ReactNode
    navItems?: NavItem[]
    user?: User | null
    showSidebar?: boolean
    sidebarCollapsed?: boolean
    onSidebarCollapsedChange?: (collapsed: boolean) => void
    onLogout?: () => void
    onThemeToggle?: () => void
    theme?: 'light' | 'dark'
    loading?: boolean
    className?: string
}

export const MainLayout: React.FC<MainLayoutProps> = ({
    children,
    navItems = [],
    user,
    showSidebar = false,
    sidebarCollapsed = false,
    onSidebarCollapsedChange,
    onLogout,
    onThemeToggle,
    theme = 'light',
    loading = false,
    className,
}) => {
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(sidebarCollapsed)

    const handleSidebarCollapsedChange = (collapsed: boolean) => {
        setIsSidebarCollapsed(collapsed)
        onSidebarCollapsedChange?.(collapsed)
    }

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <LoadingSpinner size="lg" text="Loading..." />
            </div>
        )
    }

    return (
        <ErrorBoundary>
            <div className={cn('min-h-screen bg-background', className)}>
                {/* Navbar */}
                <Navbar
                    navItems={navItems}
                    user={user}
                    onLogout={onLogout}
                    onThemeToggle={onThemeToggle}
                    theme={theme}
                />

                <div className="flex">
                    {/* Sidebar */}
                    {showSidebar && (
                        <Sidebar
                            navItems={navItems}
                            user={user}
                            collapsed={isSidebarCollapsed}
                            onCollapsedChange={handleSidebarCollapsedChange}
                            className="sticky top-16 h-[calc(100vh-4rem)]"
                        />
                    )}

                    {/* Main Content */}
                    <main
                        className={cn(
                            'flex-1 transition-all duration-300',
                            showSidebar && (isSidebarCollapsed ? 'ml-0' : 'ml-0')
                        )}
                    >
                        <ErrorBoundary>
                            {children}
                        </ErrorBoundary>
                    </main>
                </div>
            </div>
        </ErrorBoundary>
    )
}

// Dashboard Layout variant
export interface DashboardLayoutProps extends Omit<MainLayoutProps, 'showSidebar'> {
    title?: string
    description?: string
    actions?: React.ReactNode
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
    children,
    title,
    description,
    actions,
    ...props
}) => {
    return (
        <MainLayout {...props} showSidebar={true}>
            <div className="p-6">
                {/* Page Header */}
                {(title || description || actions) && (
                    <div className="mb-6">
                        <div className="flex items-center justify-between">
                            <div>
                                {title && (
                                    <h1 className="text-2xl font-bold text-foreground">{title}</h1>
                                )}
                                {description && (
                                    <p className="text-muted-foreground mt-1">{description}</p>
                                )}
                            </div>
                            {actions && (
                                <div className="flex items-center space-x-2">
                                    {actions}
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* Page Content */}
                {children}
            </div>
        </MainLayout>
    )
}

// Simple Layout without sidebar
export const SimpleLayout: React.FC<MainLayoutProps> = (props) => {
    return <MainLayout {...props} showSidebar={false} />
} 