'use client'

import React from 'react'
import Image from 'next/image'
import { ShoppingCart, Heart, Star } from 'lucide-react'
import { Card, CardContent, CardFooter } from './Card'
import { Button } from './Button'
import { cn, formatCurrency } from '@/lib/utils'
import { Product } from '@/types'

export interface ProductCardProps {
    product: Product
    onAddToCart?: (product: Product) => void
    onToggleFavorite?: (product: Product) => void
    onViewDetails?: (product: Product) => void
    isFavorite?: boolean
    showRating?: boolean
    rating?: number
    className?: string
    variant?: 'default' | 'compact' | 'detailed'
}

const ProductCard = React.forwardRef<HTMLDivElement, ProductCardProps>(
    ({
        product,
        onAddToCart,
        onToggleFavorite,
        onViewDetails,
        isFavorite = false,
        showRating = false,
        rating = 0,
        className,
        variant = 'default',
        ...props
    }, ref) => {
        const isCompact = variant === 'compact'
        const isDetailed = variant === 'detailed'

        return (
            <Card
                ref={ref}
                className={cn(
                    'group cursor-pointer transition-all hover:shadow-lg',
                    isCompact && 'max-w-xs',
                    className
                )}
                onClick={() => onViewDetails?.(product)}
                {...props}
            >
                <div className="relative overflow-hidden">
                    <Image
                        src={product.imageUrl}
                        alt={product.name}
                        width={300}
                        height={isCompact ? 200 : 250}
                        className={cn(
                            'w-full object-cover transition-transform group-hover:scale-105',
                            isCompact ? 'h-40' : 'h-48'
                        )}
                    />
                    {product.featured && (
                        <div className="absolute top-2 left-2 bg-primary text-primary-foreground px-2 py-1 rounded text-xs font-medium">
                            Featured
                        </div>
                    )}
                    {product.stock === 0 && (
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                            <span className="text-white font-medium">Out of Stock</span>
                        </div>
                    )}
                    <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button
                            size="icon"
                            variant="ghost"
                            className="h-8 w-8 bg-white/80 hover:bg-white"
                            onClick={(e) => {
                                e.stopPropagation()
                                onToggleFavorite?.(product)
                            }}
                        >
                            <Heart
                                className={cn(
                                    'h-4 w-4',
                                    isFavorite && 'fill-red-500 text-red-500'
                                )}
                            />
                        </Button>
                    </div>
                </div>

                <CardContent className={cn('p-4', isCompact && 'p-3')}>
                    <div className="space-y-2">
                        <h3 className={cn(
                            'font-semibold line-clamp-2',
                            isCompact ? 'text-sm' : 'text-base'
                        )}>
                            {product.name}
                        </h3>

                        {isDetailed && (
                            <p className="text-sm text-muted-foreground line-clamp-2">
                                {product.description}
                            </p>
                        )}

                        <div className="flex items-center justify-between">
                            <span className={cn(
                                'font-bold text-primary',
                                isCompact ? 'text-lg' : 'text-xl'
                            )}>
                                {formatCurrency(product.price)}
                            </span>

                            {showRating && rating > 0 && (
                                <div className="flex items-center space-x-1">
                                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                    <span className="text-sm text-muted-foreground">
                                        {rating.toFixed(1)}
                                    </span>
                                </div>
                            )}
                        </div>

                        {isDetailed && (
                            <div className="flex items-center justify-between text-sm text-muted-foreground">
                                <span>Category: {product.category}</span>
                                <span>Stock: {product.stock}</span>
                            </div>
                        )}
                    </div>
                </CardContent>

                <CardFooter className={cn('p-4 pt-0', isCompact && 'p-3 pt-0')}>
                    <Button
                        className="w-full"
                        onClick={(e) => {
                            e.stopPropagation()
                            onAddToCart?.(product)
                        }}
                        disabled={product.stock === 0}
                        size={isCompact ? 'sm' : 'default'}
                    >
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        Add to Cart
                    </Button>
                </CardFooter>
            </Card>
        )
    }
)

ProductCard.displayName = 'ProductCard'

export { ProductCard } 