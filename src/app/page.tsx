'use client'

import React, { useState } from 'react'
import {
  Home,
  Settings,
  Users,
  ShoppingCart,
  BarChart3
} from 'lucide-react'
import { DashboardLayout } from '@/components/layout/MainLayout'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/Tabs'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/Accordion'
import { Modal, ModalContent, ModalDescription, ModalHeader, ModalTitle, ModalTrigger } from '@/components/ui/Modal'
import { Slider } from '@/components/ui/Slider'
import { Calendar } from '@/components/ui/Calendar'
import { FileUpload } from '@/components/ui/FileUpload'
import { ProductCard } from '@/components/ui/ProductCard'
import { RichTextEditor } from '@/components/ui/RichTextEditor'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { useToast } from '@/components/ui/Toast'
import { useTheme } from '@/providers/ThemeProvider'
import { NavItem, User, Product } from '@/types'

export default function HomePage() {
  const { theme, toggleTheme } = useTheme()
  const { toast } = useToast()

  // Demo state
  const [sliderValue, setSliderValue] = useState([50])
  const [selectedDate, setSelectedDate] = useState<Date>()
  const [files, setFiles] = useState<File[]>([])
  const [editorContent, setEditorContent] = useState('<p>Start typing your content here...</p>')

  // Mock data
  const mockUser: User = {
    id: '1',
    email: 'demo@example.com',
    name: 'Demo User',
    role: 'admin',
    avatar: '',
    createdAt: new Date(),
    updatedAt: new Date(),
  }

  const navItems: NavItem[] = [
    { label: 'Dashboard', href: '/dashboard', icon: Home },
    { label: 'Products', href: '/products', icon: ShoppingCart },
    { label: 'Analytics', href: '/analytics', icon: BarChart3 },
    { label: 'Users', href: '/users', icon: Users, roles: ['admin'] },
    { label: 'Settings', href: '/settings', icon: Settings },
  ]

  const mockProduct: Product = {
    id: '1',
    name: 'Premium Headphones',
    description: 'High-quality wireless headphones with noise cancellation',
    price: 299.99,
    category: 'Electronics',
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop',
    stock: 15,
    featured: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  }

  const handleFilesSelected = (newFiles: File[]) => {
    setFiles([...files, ...newFiles])
  }

  const handleFileRemove = (index: number) => {
    setFiles(files.filter((_, i) => i !== index))
  }

  return (
    <DashboardLayout
      navItems={navItems}
      user={mockUser}
      theme={theme}
      onThemeToggle={toggleTheme}
      onLogout={() => toast.info('Logout', 'This is a demo - logout functionality not implemented')}
      title="Component Showcase"
      description="Explore all the components in this comprehensive Next.js framework"
      actions={
        <div className="flex gap-2">
          <Button onClick={() => toast.success('Success!', 'This is a success message')}>
            Test Toast
          </Button>
          <Button variant="outline" onClick={toggleTheme}>
            Toggle Theme
          </Button>
        </div>
      }
    >
      <div className="space-y-8">
        {/* Buttons Section */}
        <Card>
          <CardHeader>
            <CardTitle>Buttons</CardTitle>
            <CardDescription>Various button styles and states</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <Button>Default</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="destructive">Destructive</Button>
              <Button loading>Loading</Button>
              <Button disabled>Disabled</Button>
              <Button size="sm">Small</Button>
              <Button size="lg">Large</Button>
            </div>
          </CardContent>
        </Card>

        {/* Inputs Section */}
        <Card>
          <CardHeader>
            <CardTitle>Form Inputs</CardTitle>
            <CardDescription>Input components with validation and variants</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input label="Default Input" placeholder="Enter text..." />
              <Input
                label="Email Input"
                type="email"
                placeholder="your@email.com"
                helperText="We'll never share your email"
              />
              <Input
                label="Required Field"
                required
                placeholder="This field is required"
              />
              <Input
                label="Error State"
                error="This field has an error"
                placeholder="Error example"
              />
            </div>
          </CardContent>
        </Card>

        {/* Interactive Components */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Slider */}
          <Card>
            <CardHeader>
              <CardTitle>Slider</CardTitle>
              <CardDescription>Range input with value display</CardDescription>
            </CardHeader>
            <CardContent>
              <Slider
                label="Volume"
                value={sliderValue}
                onValueChange={setSliderValue}
                max={100}
                step={1}
                showValue
              />
            </CardContent>
          </Card>

          {/* Calendar */}
          <Card>
            <CardHeader>
              <CardTitle>Calendar</CardTitle>
              <CardDescription>Date picker component</CardDescription>
            </CardHeader>
            <CardContent>
              <Calendar
                selected={selectedDate}
                onSelect={setSelectedDate}
              />
            </CardContent>
          </Card>
        </div>

        {/* File Upload */}
        <Card>
          <CardHeader>
            <CardTitle>File Upload</CardTitle>
            <CardDescription>Drag and drop file upload with preview</CardDescription>
          </CardHeader>
          <CardContent>
            <FileUpload
              onFilesSelected={handleFilesSelected}
              onFileRemove={handleFileRemove}
              files={files}
              multiple
              accept="image/*,.pdf,.doc,.docx"
              maxFiles={5}
            />
          </CardContent>
        </Card>

        {/* Product Card */}
        <Card>
          <CardHeader>
            <CardTitle>Product Card</CardTitle>
            <CardDescription>E-commerce product display component</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <ProductCard
                product={mockProduct}
                onAddToCart={() => toast.success('Added to Cart', `${mockProduct.name} added to cart`)}
                onToggleFavorite={() => toast.info('Favorite', 'Toggled favorite status')}
                onViewDetails={() => toast.info('View Details', 'Opening product details')}
                showRating
                rating={4.5}
              />
            </div>
          </CardContent>
        </Card>

        {/* Rich Text Editor */}
        <Card>
          <CardHeader>
            <CardTitle>Rich Text Editor</CardTitle>
            <CardDescription>WYSIWYG editor for content creation</CardDescription>
          </CardHeader>
          <CardContent>
            <RichTextEditor
              content={editorContent}
              onChange={setEditorContent}
              placeholder="Start writing your content..."
              minHeight={300}
            />
          </CardContent>
        </Card>

        {/* Modal Demo */}
        <Card>
          <CardHeader>
            <CardTitle>Modal & Loading States</CardTitle>
            <CardDescription>Modal dialogs and loading components</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4 items-center">
              <Modal>
                <ModalTrigger asChild>
                  <Button>Open Modal</Button>
                </ModalTrigger>
                <ModalContent>
                  <ModalHeader>
                    <ModalTitle>Demo Modal</ModalTitle>
                    <ModalDescription>
                      This is a demonstration of the modal component.
                    </ModalDescription>
                  </ModalHeader>
                  <div className="py-4">
                    <p>Modal content goes here.</p>
                  </div>
                </ModalContent>
              </Modal>

              <div className="flex items-center gap-4">
                <LoadingSpinner size="sm" />
                <LoadingSpinner size="md" />
                <LoadingSpinner size="lg" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Toast Demo */}
        <Card>
          <CardHeader>
            <CardTitle>Toast Notifications</CardTitle>
            <CardDescription>Different types of toast notifications</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <Button onClick={() => toast.success('Success!', 'Operation completed successfully')}>
                Success Toast
              </Button>
              <Button
                variant="destructive"
                onClick={() => toast.error('Error!', 'Something went wrong')}
              >
                Error Toast
              </Button>
              <Button
                variant="outline"
                onClick={() => toast.warning('Warning!', 'Please check your input')}
              >
                Warning Toast
              </Button>
              <Button
                variant="secondary"
                onClick={() => toast.info('Info', 'Here is some information')}
              >
                Info Toast
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
