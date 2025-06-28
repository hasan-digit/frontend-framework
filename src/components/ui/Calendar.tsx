'use client'

import React, { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from './Button'
import { cn } from '@/lib/utils'

export interface CalendarProps {
    selected?: Date
    onSelect?: (date: Date) => void
    disabled?: (date: Date) => boolean
    className?: string
}

const Calendar = React.forwardRef<HTMLDivElement, CalendarProps>(
    ({ selected, onSelect, disabled, className, ...props }, ref) => {
        const [currentMonth, setCurrentMonth] = useState(new Date())

        const monthNames = [
            'January', 'February', 'March', 'April', 'May', 'June',
            'July', 'August', 'September', 'October', 'November', 'December'
        ]

        const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

        const getDaysInMonth = (date: Date) => {
            return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
        }

        const getFirstDayOfMonth = (date: Date) => {
            return new Date(date.getFullYear(), date.getMonth(), 1).getDay()
        }

        const isSameDay = (date1: Date, date2: Date) => {
            return date1.getDate() === date2.getDate() &&
                date1.getMonth() === date2.getMonth() &&
                date1.getFullYear() === date2.getFullYear()
        }

        const handleDateClick = (date: Date) => {
            if (disabled?.(date)) return
            onSelect?.(date)
        }

        const navigateMonth = (direction: 'prev' | 'next') => {
            setCurrentMonth(prev => {
                const newMonth = new Date(prev)
                if (direction === 'prev') {
                    newMonth.setMonth(prev.getMonth() - 1)
                } else {
                    newMonth.setMonth(prev.getMonth() + 1)
                }
                return newMonth
            })
        }

        const renderCalendar = () => {
            const daysInMonth = getDaysInMonth(currentMonth)
            const firstDay = getFirstDayOfMonth(currentMonth)
            const days = []

            // Empty cells for days before the first day of the month
            for (let i = 0; i < firstDay; i++) {
                days.push(<div key={`empty-${i}`} className="h-9" />)
            }

            // Days of the month
            for (let day = 1; day <= daysInMonth; day++) {
                const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day)
                const isDisabled = disabled?.(date)
                const isSelected = selected && isSameDay(date, selected)

                days.push(
                    <Button
                        key={day}
                        variant={isSelected ? 'default' : 'ghost'}
                        size="sm"
                        className={cn(
                            'h-9 w-9 p-0 font-normal',
                            isSelected && 'bg-primary text-primary-foreground',
                            isDisabled && 'opacity-50 cursor-not-allowed'
                        )}
                        onClick={() => handleDateClick(date)}
                        disabled={isDisabled}
                    >
                        {day}
                    </Button>
                )
            }

            return days
        }

        return (
            <div ref={ref} className={cn('p-3 border rounded-lg', className)} {...props}>
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                    <Button
                        variant="outline"
                        size="icon"
                        className="h-7 w-7"
                        onClick={() => navigateMonth('prev')}
                    >
                        <ChevronLeft className="h-4 w-4" />
                    </Button>

                    <div className="text-sm font-medium">
                        {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
                    </div>

                    <Button
                        variant="outline"
                        size="icon"
                        className="h-7 w-7"
                        onClick={() => navigateMonth('next')}
                    >
                        <ChevronRight className="h-4 w-4" />
                    </Button>
                </div>

                {/* Day names */}
                <div className="grid grid-cols-7 gap-1 mb-1">
                    {dayNames.map(day => (
                        <div
                            key={day}
                            className="h-9 w-9 flex items-center justify-center text-xs font-medium text-muted-foreground"
                        >
                            {day}
                        </div>
                    ))}
                </div>

                {/* Calendar grid */}
                <div className="grid grid-cols-7 gap-1">
                    {renderCalendar()}
                </div>
            </div>
        )
    }
)

Calendar.displayName = 'Calendar'

export { Calendar } 