'use client'

import React, { useCallback, useState } from 'react'
import { Upload, X, File, Image as ImageIcon } from 'lucide-react'
import { Button } from './Button'
import { cn } from '@/lib/utils'

export interface FileUploadProps {
    onFilesSelected: (files: File[]) => void
    onFileRemove?: (index: number) => void
    accept?: string
    multiple?: boolean
    maxFiles?: number
    maxSize?: number // in bytes
    className?: string
    disabled?: boolean
    preview?: boolean
    files?: File[]
}

const FileUpload = React.forwardRef<HTMLDivElement, FileUploadProps>(
    ({
        onFilesSelected,
        onFileRemove,
        accept = '*/*',
        multiple = false,
        maxFiles = 5,
        maxSize = 10 * 1024 * 1024, // 10MB
        className,
        disabled = false,
        preview = true,
        files = [],
        ...props
    }, ref) => {
        const [isDragOver, setIsDragOver] = useState(false)
        const [error, setError] = useState<string | null>(null)

        const validateFiles = useCallback((fileList: FileList) => {
            const newFiles = Array.from(fileList)

            // Check file count
            if (!multiple && newFiles.length > 1) {
                setError('Only one file is allowed')
                return []
            }

            if (files.length + newFiles.length > maxFiles) {
                setError(`Maximum ${maxFiles} files allowed`)
                return []
            }

            // Check file size
            const oversizedFiles = newFiles.filter(file => file.size > maxSize)
            if (oversizedFiles.length > 0) {
                setError(`File size must be less than ${(maxSize / (1024 * 1024)).toFixed(1)}MB`)
                return []
            }

            setError(null)
            return newFiles
        }, [files.length, maxFiles, maxSize, multiple])

        const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
            e.preventDefault()
            setIsDragOver(false)

            if (disabled) return

            const droppedFiles = validateFiles(e.dataTransfer.files)
            if (droppedFiles.length > 0) {
                onFilesSelected(droppedFiles)
            }
        }, [disabled, onFilesSelected, validateFiles])

        const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
            e.preventDefault()
            if (!disabled) {
                setIsDragOver(true)
            }
        }, [disabled])

        const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
            e.preventDefault()
            setIsDragOver(false)
        }, [])

        const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
            if (e.target.files) {
                const selectedFiles = validateFiles(e.target.files)
                if (selectedFiles.length > 0) {
                    onFilesSelected(selectedFiles)
                }
            }
        }, [onFilesSelected, validateFiles])

        const formatFileSize = (bytes: number) => {
            if (bytes === 0) return '0 Bytes'
            const k = 1024
            const sizes = ['Bytes', 'KB', 'MB', 'GB']
            const i = Math.floor(Math.log(bytes) / Math.log(k))
            return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
        }

        const isImage = (file: File) => file.type.startsWith('image/')

        return (
            <div ref={ref} className={cn('w-full', className)} {...props}>
                <div
                    className={cn(
                        'relative border-2 border-dashed rounded-lg p-6 transition-colors',
                        isDragOver && !disabled && 'border-primary bg-primary/5',
                        disabled && 'opacity-50 cursor-not-allowed',
                        !disabled && 'cursor-pointer hover:border-primary hover:bg-primary/5',
                        error && 'border-destructive',
                        'border-border'
                    )}
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                >
                    <input
                        type="file"
                        accept={accept}
                        multiple={multiple}
                        onChange={handleFileSelect}
                        disabled={disabled}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
                    />

                    <div className="flex flex-col items-center justify-center space-y-2 text-center">
                        <Upload className="h-8 w-8 text-muted-foreground" />
                        <div className="text-sm">
                            <span className="font-medium">Click to upload</span> or drag and drop
                        </div>
                        <div className="text-xs text-muted-foreground">
                            {accept !== '*/*' && `Accepts: ${accept}`}
                            {maxSize && ` • Max size: ${(maxSize / (1024 * 1024)).toFixed(1)}MB`}
                            {multiple && ` • Max files: ${maxFiles}`}
                        </div>
                    </div>
                </div>

                {error && (
                    <p className="text-sm text-destructive mt-2">{error}</p>
                )}

                {preview && files.length > 0 && (
                    <div className="mt-4 space-y-2">
                        <h4 className="text-sm font-medium">Uploaded Files</h4>
                        <div className="space-y-2">
                            {files.map((file, index) => (
                                <div
                                    key={`${file.name}-${index}`}
                                    className="flex items-center space-x-3 p-3 border rounded-lg"
                                >
                                    {isImage(file) ? (
                                        <ImageIcon className="h-8 w-8 text-blue-500" />
                                    ) : (
                                        <File className="h-8 w-8 text-gray-500" />
                                    )}

                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium truncate">{file.name}</p>
                                        <p className="text-xs text-muted-foreground">
                                            {formatFileSize(file.size)}
                                        </p>
                                    </div>

                                    {onFileRemove && (
                                        <Button
                                            size="icon"
                                            variant="ghost"
                                            className="h-8 w-8"
                                            onClick={() => onFileRemove(index)}
                                        >
                                            <X className="h-4 w-4" />
                                        </Button>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        )
    }
)

FileUpload.displayName = 'FileUpload'

export { FileUpload } 