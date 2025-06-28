'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Menu, X, User, LogOut, Settings, Moon, Sun } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'
import { NavItem, User as UserType } from '@/types'

export interface NavbarProps {
    navItems: NavItem[]
    user?: UserType | null
    onLogout?: () => void
    onThemeToggle?: () => void
    theme?: 'light' | 'dark'
    className?: string
}

const Navbar = React.forwardRef<HTMLElement, NavbarProps>(
    ({ navItems, user, onLogout, onThemeToggle, theme = 'light', className, ...props }, ref) => {
        const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
        const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)

        const filteredNavItems = navItems.filter(item =>
            !item.roles || !user || item.roles.includes(user.role)
        )

        const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen)
        const toggleUserMenu = () => setIsUserMenuOpen(!isUserMenuOpen)

        return (
            <nav ref={ref} className={cn('bg-background border-b', className)} {...props}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        {/* Logo and Desktop Navigation */}
                        <div className="flex">
                            <div className="flex-shrink-0 flex items-center">
                                <Link href="/" className="text-xl font-bold text-primary">
                                    YourApp
                                </Link>
                            </div>

                            {/* Desktop Navigation */}
                            <div className="hidden md:ml-6 md:flex md:space-x-8">
                                {filteredNavItems.map((item) => (
                                    <div key={item.href} className="relative group">
                                        <Link
                                            href={item.href}
                                            className="inline-flex items-center px-1 pt-1 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                                        >
                                            {item.icon && <item.icon className="h-4 w-4 mr-2" />}
                                            {item.label}
                                        </Link>

                                        {/* Dropdown for items with children */}
                                        {item.children && (
                                            <div className="absolute left-0 mt-2 w-48 bg-background border rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                                                <div className="py-1">
                                                    {item.children.map((child) => (
                                                        <Link
                                                            key={child.href}
                                                            href={child.href}
                                                            className="block px-4 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                                                        >
                                                            {child.icon && <child.icon className="h-4 w-4 mr-2 inline" />}
                                                            {child.label}
                                                        </Link>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right side - Theme toggle and User menu */}
                        <div className="flex items-center space-x-4">
                            {/* Theme Toggle */}
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={onThemeToggle}
                                className="h-9 w-9"
                            >
                                {theme === 'light' ? (
                                    <Moon className="h-4 w-4" />
                                ) : (
                                    <Sun className="h-4 w-4" />
                                )}
                            </Button>

                            {/* User Menu */}
                            {user ? (
                                <div className="relative">
                                    <Button
                                        variant="ghost"
                                        onClick={toggleUserMenu}
                                        className="flex items-center space-x-2"
                                    >
                                        <div className="h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">
                                            {user.name.charAt(0).toUpperCase()}
                                        </div>
                                        <span className="hidden md:block text-sm font-medium">
                                            {user.name}
                                        </span>
                                    </Button>

                                    {/* User Dropdown */}
                                    {isUserMenuOpen && (
                                        <div className="absolute right-0 mt-2 w-48 bg-background border rounded-md shadow-lg z-50">
                                            <div className="py-1">
                                                <div className="px-4 py-2 text-sm text-muted-foreground border-b">
                                                    <div className="font-medium">{user.name}</div>
                                                    <div className="text-xs">{user.email}</div>
                                                </div>

                                                <Link
                                                    href="/profile"
                                                    className="flex items-center px-4 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                                                >
                                                    <User className="h-4 w-4 mr-2" />
                                                    Profile
                                                </Link>

                                                <Link
                                                    href="/settings"
                                                    className="flex items-center px-4 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                                                >
                                                    <Settings className="h-4 w-4 mr-2" />
                                                    Settings
                                                </Link>

                                                <button
                                                    onClick={onLogout}
                                                    className="flex items-center w-full px-4 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                                                >
                                                    <LogOut className="h-4 w-4 mr-2" />
                                                    Logout
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <div className="flex items-center space-x-2">
                                    <Link href="/login">
                                        <Button variant="ghost">Login</Button>
                                    </Link>
                                    <Link href="/register">
                                        <Button>Sign Up</Button>
                                    </Link>
                                </div>
                            )}

                            {/* Mobile menu button */}
                            <div className="md:hidden">
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={toggleMobileMenu}
                                    className="h-9 w-9"
                                >
                                    {isMobileMenuOpen ? (
                                        <X className="h-5 w-5" />
                                    ) : (
                                        <Menu className="h-5 w-5" />
                                    )}
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Mobile Navigation */}
                {isMobileMenuOpen && (
                    <div className="md:hidden">
                        <div className="px-2 pt-2 pb-3 space-y-1 border-t">
                            {filteredNavItems.map((item) => (
                                <div key={item.href}>
                                    <Link
                                        href={item.href}
                                        className="flex items-center px-3 py-2 text-base font-medium text-muted-foreground hover:text-foreground hover:bg-accent rounded-md"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                    >
                                        {item.icon && <item.icon className="h-5 w-5 mr-3" />}
                                        {item.label}
                                    </Link>

                                    {/* Mobile submenu */}
                                    {item.children && (
                                        <div className="ml-6 space-y-1">
                                            {item.children.map((child) => (
                                                <Link
                                                    key={child.href}
                                                    href={child.href}
                                                    className="flex items-center px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent rounded-md"
                                                    onClick={() => setIsMobileMenuOpen(false)}
                                                >
                                                    {child.icon && <child.icon className="h-4 w-4 mr-2" />}
                                                    {child.label}
                                                </Link>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </nav>
        )
    }
)

Navbar.displayName = 'Navbar'

export { Navbar } 