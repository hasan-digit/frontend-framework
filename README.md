# Next.js Frontend Framework

A scalable, reusable, and production-ready Next.js frontend framework with comprehensive UI components, role-based authentication, real-time features, and modern development practices.

## 🚀 Features

### 🛠️ Tech Stack
- **Next.js 15** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Socket.IO** for real-time features
- **React Query** for data fetching with caching
- **React Hook Form** for form handling
- **Zod** for validation
- **Lucide React** for icons
- **TipTap** for rich text editing

### 💡 Core Components

#### UI Components
- **Button** - Multiple variants (default, secondary, outline, ghost, destructive, link) with loading states
- **Input** - Form inputs with validation, icons, and helper text
- **Card** - Flexible card component with header, content, and footer
- **Modal** - Accessible dialog component with backdrop
- **Tabs** - Tabbed interface component
- **Accordion** - Collapsible content sections
- **Slider** - Range input with value display
- **Calendar** - Date picker component
- **FileUpload** - Drag & drop file upload with preview
- **ProductCard** - E-commerce product display component
- **RichTextEditor** - WYSIWYG editor for content creation
- **LoadingSpinner** - Loading indicators in multiple sizes
- **Toast** - Notification system with different types

#### Layout Components
- **Navbar** - Responsive navigation with user menu and theme toggle
- **Sidebar** - Collapsible sidebar for dashboard layouts
- **MainLayout** - Flexible layout system
- **DashboardLayout** - Pre-configured dashboard layout
- **ErrorBoundary** - Error handling with fallback UI

### ⚙️ Architecture Features

#### Authentication & Authorization
- **Role-based middleware** - Route protection based on user roles
- **Next.js Middleware** - Server-side route protection
- **Protected routes** - Admin, user, and moderator access levels

#### Data Management
- **React Query integration** - Caching, background updates, optimistic updates
- **Custom API hooks** - useApi, usePaginatedApi, useApiMutation
- **Error handling** - Centralized error management
- **Loading states** - Automatic loading indicators

#### Real-time Features
- **Socket.IO integration** - Real-time data updates
- **Custom hooks** - useSocket, useSocketEvent, useRealtimeData
- **Connection management** - Auto-reconnection and error handling

#### Theme System
- **Light/Dark mode** - System preference detection
- **CSS Variables** - Consistent theming across components
- **Theme persistence** - localStorage integration

#### Developer Experience
- **TypeScript** - Full type safety
- **Custom hooks** - Reusable logic
- **Utility functions** - Common helpers
- **Error boundaries** - Graceful error handling
- **Loading states** - Route-based loading UI

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Demo page showcasing components
│   ├── loading.tsx        # Global loading component
│   └── globals.css        # Global styles and CSS variables
├── components/
│   ├── ui/                # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Card.tsx
│   │   ├── Modal.tsx
│   │   ├── Tabs.tsx
│   │   ├── Accordion.tsx
│   │   ├── Slider.tsx
│   │   ├── Calendar.tsx
│   │   ├── FileUpload.tsx
│   │   ├── ProductCard.tsx
│   │   ├── RichTextEditor.tsx
│   │   ├── LoadingSpinner.tsx
│   │   ├── Toast.tsx
│   │   └── ErrorBoundary.tsx
│   └── layout/            # Layout components
│       ├── Navbar.tsx
│       ├── Sidebar.tsx
│       └── MainLayout.tsx
├── hooks/                 # Custom React hooks
│   ├── useApi.ts         # API integration hooks
│   └── useSocket.ts      # Socket.IO hooks
├── providers/             # React context providers
│   ├── QueryProvider.tsx # React Query provider
│   └── ThemeProvider.tsx # Theme management
├── lib/                   # Utility functions
│   └── utils.ts          # Common utilities
├── types/                 # TypeScript type definitions
│   └── index.ts          # Global types
└── middleware.ts          # Next.js middleware for route protection
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone or download the framework**
2. **Install dependencies:**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open [http://localhost:3000](http://localhost:3000)** to see the component showcase

### Environment Variables

Create a `.env.local` file:

```env
# Socket.IO server URL (optional)
NEXT_PUBLIC_SOCKET_URL=http://localhost:3001

# API base URL (optional)
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

## 📚 Usage Examples

### Basic Component Usage

```tsx
import { Button, Input, Card } from '@/components/ui'

function MyComponent() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>My Form</CardTitle>
      </CardHeader>
      <CardContent>
        <Input label="Email" type="email" required />
        <Button className="mt-4">Submit</Button>
      </CardContent>
    </Card>
  )
}
```

### Layout Usage

```tsx
import { DashboardLayout } from '@/components/layout/MainLayout'

function Dashboard() {
  const navItems = [
    { label: 'Dashboard', href: '/dashboard', icon: Home },
    { label: 'Settings', href: '/settings', icon: Settings },
  ]

  return (
    <DashboardLayout
      navItems={navItems}
      user={user}
      title="Dashboard"
      description="Welcome to your dashboard"
    >
      <div>Dashboard content here...</div>
    </DashboardLayout>
  )
}
```

### API Integration

```tsx
import { useApi, useCreateMutation } from '@/hooks/useApi'
import { useToast } from '@/components/ui/Toast'

function ProductList() {
  const { toast } = useToast()
  const { data: products, isLoading, error } = useApi<Product[]>('/api/products')
  
  const createProduct = useCreateMutation<Product, CreateProductData>(
    '/api/products',
    {
      onSuccess: () => toast.success('Product created!'),
      onError: (error) => toast.error('Failed to create product'),
      invalidateQueries: ['/api/products']
    }
  )

  if (isLoading) return <LoadingSpinner />
  if (error) return <div>Error loading products</div>

  return (
    <div>
      {products?.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
```

### Real-time Features

```tsx
import { useSocket, useRealtimeData } from '@/hooks/useSocket'

function LiveChat() {
  const { emit, connected } = useSocket()
  const messages = useRealtimeData<Message[]>('messages', [])

  const sendMessage = (text: string) => {
    emit('send_message', { text, userId: user.id })
  }

  return (
    <div>
      <div>Status: {connected ? 'Connected' : 'Disconnected'}</div>
      {messages?.map(message => (
        <div key={message.id}>{message.text}</div>
      ))}
    </div>
  )
}
```

### Theme Integration

```tsx
import { useTheme } from '@/providers/ThemeProvider'

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  
  return (
    <Button onClick={toggleTheme}>
      {theme === 'light' ? '🌙' : '☀️'}
    </Button>
  )
}
```

## 🔐 Authentication & Authorization

### Route Protection

The middleware automatically protects routes based on user roles:

```typescript
// middleware.ts
const protectedRoutes = {
  '/admin': ['admin'],
  '/dashboard': ['admin', 'user', 'moderator'],
  '/users': ['admin'],
}
```

### Role-based Navigation

```tsx
const navItems: NavItem[] = [
  { label: 'Dashboard', href: '/dashboard' },
  { label: 'Users', href: '/users', roles: ['admin'] }, // Only visible to admins
  { label: 'Settings', href: '/settings' },
]
```

## 🎨 Theming & Customization

### CSS Variables

The framework uses CSS variables for consistent theming:

```css
:root {
  --primary: 240 5.9% 10%;
  --primary-foreground: 0 0% 98%;
  --secondary: 240 4.8% 95.9%;
  /* ... more variables */
}
```

### Component Variants

Components support multiple variants:

```tsx
<Button variant="default">Default</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button size="sm">Small</Button>
<Button size="lg">Large</Button>
```

## 📱 Responsive Design

All components are mobile-first and responsive:

- **Navbar** - Collapses to hamburger menu on mobile
- **Sidebar** - Can be collapsed/hidden on smaller screens
- **Cards** - Stack vertically on mobile
- **Forms** - Adjust layout for touch interfaces

## 🧪 Testing

The framework is built with testing in mind:

```bash
# Run tests (when configured)
npm test

# Run linting
npm run lint

# Type checking
npm run type-check
```

## 🚀 Production Deployment

### Build for Production

```bash
npm run build
npm start
```

### Environment Configuration

Ensure all environment variables are set for production:

- API endpoints
- Authentication keys
- Socket.IO server URLs

### Performance Optimizations

- **Code splitting** - Automatic with Next.js
- **Image optimization** - Built-in Next.js features
- **Caching** - React Query for data caching
- **Bundle analysis** - Use `npm run analyze`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For questions and support:

1. Check the component showcase at `/`
2. Review the examples in this README
3. Check the TypeScript definitions for prop interfaces
4. Open an issue for bugs or feature requests

## 🔄 Updates & Maintenance

- **Dependencies** - Regularly updated for security and features
- **Components** - Continuously improved based on usage
- **Documentation** - Updated with new features and examples
- **Best practices** - Framework evolves with React/Next.js ecosystem

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**
