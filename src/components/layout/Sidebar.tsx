'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronDown, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { NavItem, User } from '@/types'

export interface SidebarProps {
    navItems: NavItem[]
    user?: User | null
    className?: string
    collapsed?: boolean
    onCollapsedChange?: (collapsed: boolean) => void
}

const Sidebar = React.forwardRef<HTMLElement, SidebarProps>(
    ({ navItems, user, className, collapsed = false, onCollapsedChange, ...props }, ref) => {
        const pathname = usePathname()
        const [expandedItems, setExpandedItems] = useState<string[]>([])

        const filteredNavItems = navItems.filter(item =>
            !item.roles || !user || item.roles.includes(user.role)
        )

        const toggleExpanded = (href: string) => {
            setExpandedItems(prev =>
                prev.includes(href)
                    ? prev.filter(item => item !== href)
                    : [...prev, href]
            )
        }

        const isActive = (href: string) => pathname === href
        const isParentActive = (item: NavItem) => {
            if (isActive(item.href)) return true
            return item.children?.some(child => isActive(child.href)) || false
        }

        const SidebarItem = ({ item, level = 0 }: { item: NavItem; level?: number }) => {
            const hasChildren = item.children && item.children.length > 0
            const isExpanded = expandedItems.includes(item.href)
            const itemIsActive = isActive(item.href)
            const parentIsActive = isParentActive(item)

            return (
                <div>
                    {hasChildren ? (
                        <button
                            onClick={() => toggleExpanded(item.href)}
                            className={cn(
                                'w-full flex items-center justify-between px-3 py-2 text-sm font-medium rounded-md transition-colors',
                                level > 0 && 'ml-4',
                                parentIsActive
                                    ? 'bg-primary text-primary-foreground'
                                    : 'text-muted-foreground hover:text-foreground hover:bg-accent'
                            )}
                        >
                            <div className="flex items-center">
                                {item.icon && (
                                    <item.icon className={cn('h-4 w-4', !collapsed && 'mr-3')} />
                                )}
                                {!collapsed && (
                                    <span className="truncate">{item.label}</span>
                                )}
                            </div>
                            {!collapsed && (
                                isExpanded ? (
                                    <ChevronDown className="h-4 w-4" />
                                ) : (
                                    <ChevronRight className="h-4 w-4" />
                                )
                            )}
                        </button>
                    ) : (
                        <Link
                            href={item.href}
                            className={cn(
                                'flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors',
                                level > 0 && 'ml-4',
                                itemIsActive
                                    ? 'bg-primary text-primary-foreground'
                                    : 'text-muted-foreground hover:text-foreground hover:bg-accent'
                            )}
                        >
                            {item.icon && (
                                <item.icon className={cn('h-4 w-4', !collapsed && 'mr-3')} />
                            )}
                            {!collapsed && (
                                <span className="truncate">{item.label}</span>
                            )}
                        </Link>
                    )}

                    {/* Render children */}
                    {hasChildren && isExpanded && !collapsed && (
                        <div className="mt-1 space-y-1">
                            {item.children!.map((child) => (
                                <SidebarItem key={child.href} item={child} level={level + 1} />
                            ))}
                        </div>
                    )}
                </div>
            )
        }

        return (
            <aside
                ref={ref}
                className={cn(
                    'flex flex-col bg-background border-r transition-all duration-300',
                    collapsed ? 'w-16' : 'w-64',
                    className
                )}
                {...props}
            >
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b">
                    {!collapsed && (
                        <h2 className="text-lg font-semibold text-foreground">
                            Dashboard
                        </h2>
                    )}
                    <button
                        onClick={() => onCollapsedChange?.(!collapsed)}
                        className="p-1.5 rounded-md hover:bg-accent transition-colors"
                    >
                        <ChevronRight
                            className={cn(
                                'h-4 w-4 transition-transform',
                                collapsed ? 'rotate-0' : 'rotate-180'
                            )}
                        />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                    {filteredNavItems.map((item) => (
                        <SidebarItem key={item.href} item={item} />
                    ))}
                </nav>

                {/* User Info */}
                {user && (
                    <div className="p-4 border-t">
                        <div className={cn(
                            'flex items-center',
                            collapsed ? 'justify-center' : 'space-x-3'
                        )}>
                            <div className="h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">
                                {user.name.charAt(0).toUpperCase()}
                            </div>
                            {!collapsed && (
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-foreground truncate">
                                        {user.name}
                                    </p>
                                    <p className="text-xs text-muted-foreground truncate">
                                        {user.email}
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </aside>
        )
    }
)

Sidebar.displayName = 'Sidebar'

export { Sidebar } 