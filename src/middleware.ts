import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Define protected routes and their required roles
const protectedRoutes = {
    '/admin': ['admin'],
    '/dashboard': ['admin', 'user', 'moderator'],
    '/profile': ['admin', 'user', 'moderator'],
    '/settings': ['admin', 'user', 'moderator'],
    '/users': ['admin'],
    '/products/manage': ['admin', 'moderator'],
} as const

// Public routes that don't require authentication
const publicRoutes = [
    '/',
    '/login',
    '/register',
    '/forgot-password',
    '/reset-password',
    '/about',
    '/contact',
    '/products',
    '/api/auth',
]

// API routes that should be excluded from middleware
const apiRoutes = [
    '/api/auth',
    '/api/public',
]

export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl

    // Skip middleware for API routes, static files, and Next.js internals
    if (
        pathname.startsWith('/_next') ||
        pathname.startsWith('/api') ||
        pathname.startsWith('/static') ||
        pathname.includes('.')
    ) {
        return NextResponse.next()
    }

    // Check if route is public
    const isPublicRoute = publicRoutes.some(route =>
        pathname === route || pathname.startsWith(route + '/')
    )

    if (isPublicRoute) {
        return NextResponse.next()
    }

    // Get user session from cookies or headers
    const token = request.cookies.get('auth-token')?.value
    const userRole = request.cookies.get('user-role')?.value as 'admin' | 'user' | 'moderator'

    // Redirect to login if no token
    if (!token) {
        const loginUrl = new URL('/login', request.url)
        loginUrl.searchParams.set('redirect', pathname)
        return NextResponse.redirect(loginUrl)
    }

    // Check role-based access
    const matchedRoute = Object.entries(protectedRoutes).find(([route]) =>
        pathname === route || pathname.startsWith(route + '/')
    )

    if (matchedRoute) {
        const [route, allowedRoles] = matchedRoute

        if (!userRole || !(allowedRoles as readonly string[]).includes(userRole)) {
            // Redirect to unauthorized page or home
            const unauthorizedUrl = new URL('/unauthorized', request.url)
            return NextResponse.redirect(unauthorizedUrl)
        }
    }

    // Add security headers
    const response = NextResponse.next()

    response.headers.set('X-Frame-Options', 'DENY')
    response.headers.set('X-Content-Type-Options', 'nosniff')
    response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin')
    response.headers.set(
        'Content-Security-Policy',
        "default-src 'self'; script-src 'self' 'unsafe-eval' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:;"
    )

    return response
}

export const config = {
    matcher: [
        /*
         * Match all request paths except for the ones starting with:
         * - api (API routes)
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         */
        '/((?!api|_next/static|_next/image|favicon.ico).*)',
    ],
} 