'use client'

import React from 'react'
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import { Bold, Italic, Underline, List, ListOrdered, Quote, Undo, Redo } from 'lucide-react'
import { Button } from './Button'
import { cn } from '@/lib/utils'

export interface RichTextEditorProps {
    content?: string
    onChange?: (content: string) => void
    placeholder?: string
    className?: string
    editable?: boolean
    minHeight?: number
}

const RichTextEditor = React.forwardRef<HTMLDivElement, RichTextEditorProps>(
    ({
        content = '',
        onChange,
        placeholder = 'Start typing...',
        className,
        editable = true,
        minHeight = 200,
        ...props
    }, ref) => {
        const editor = useEditor({
            extensions: [StarterKit],
            content,
            editable,
            onUpdate: ({ editor }) => {
                onChange?.(editor.getHTML())
            },
            editorProps: {
                attributes: {
                    class: cn(
                        'prose prose-sm sm:prose lg:prose-lg xl:prose-2xl mx-auto focus:outline-none',
                        'min-h-[200px] p-4'
                    ),
                },
            },
        })

        if (!editor) {
            return null
        }

        const ToolbarButton = ({
            onClick,
            isActive = false,
            disabled = false,
            children
        }: {
            onClick: () => void
            isActive?: boolean
            disabled?: boolean
            children: React.ReactNode
        }) => (
            <Button
                variant={isActive ? 'default' : 'ghost'}
                size="sm"
                onClick={onClick}
                disabled={disabled}
                className="h-8 w-8 p-0"
            >
                {children}
            </Button>
        )

        return (
            <div ref={ref} className={cn('border rounded-lg overflow-hidden', className)} {...props}>
                {editable && (
                    <div className="border-b bg-muted/50 p-2 flex items-center gap-1 flex-wrap">
                        <ToolbarButton
                            onClick={() => editor.chain().focus().toggleBold().run()}
                            isActive={editor.isActive('bold')}
                        >
                            <Bold className="h-4 w-4" />
                        </ToolbarButton>

                        <ToolbarButton
                            onClick={() => editor.chain().focus().toggleItalic().run()}
                            isActive={editor.isActive('italic')}
                        >
                            <Italic className="h-4 w-4" />
                        </ToolbarButton>

                        <div className="w-px h-6 bg-border mx-1" />

                        <ToolbarButton
                            onClick={() => editor.chain().focus().toggleBulletList().run()}
                            isActive={editor.isActive('bulletList')}
                        >
                            <List className="h-4 w-4" />
                        </ToolbarButton>

                        <ToolbarButton
                            onClick={() => editor.chain().focus().toggleOrderedList().run()}
                            isActive={editor.isActive('orderedList')}
                        >
                            <ListOrdered className="h-4 w-4" />
                        </ToolbarButton>

                        <ToolbarButton
                            onClick={() => editor.chain().focus().toggleBlockquote().run()}
                            isActive={editor.isActive('blockquote')}
                        >
                            <Quote className="h-4 w-4" />
                        </ToolbarButton>

                        <div className="w-px h-6 bg-border mx-1" />

                        <ToolbarButton
                            onClick={() => editor.chain().focus().undo().run()}
                            disabled={!editor.can().undo()}
                        >
                            <Undo className="h-4 w-4" />
                        </ToolbarButton>

                        <ToolbarButton
                            onClick={() => editor.chain().focus().redo().run()}
                            disabled={!editor.can().redo()}
                        >
                            <Redo className="h-4 w-4" />
                        </ToolbarButton>

                        <div className="ml-auto flex items-center gap-2">
                            <select
                                value=""
                                onChange={(e) => {
                                    const level = parseInt(e.target.value)
                                    if (level === 0) {
                                        editor.chain().focus().setParagraph().run()
                                    } else {
                                        editor.chain().focus().toggleHeading({ level: level as 1 | 2 | 3 | 4 | 5 | 6 }).run()
                                    }
                                }}
                                className="text-sm border rounded px-2 py-1 bg-background"
                            >
                                <option value="">Format</option>
                                <option value="0">Paragraph</option>
                                <option value="1">Heading 1</option>
                                <option value="2">Heading 2</option>
                                <option value="3">Heading 3</option>
                            </select>
                        </div>
                    </div>
                )}

                <div
                    className={cn('relative', `min-h-[${minHeight}px]`)}
                    style={{ minHeight }}
                >
                    <EditorContent editor={editor} />
                    {editor.isEmpty && (
                        <div className="absolute top-4 left-4 text-muted-foreground pointer-events-none">
                            {placeholder}
                        </div>
                    )}
                </div>
            </div>
        )
    }
)

RichTextEditor.displayName = 'RichTextEditor'

export { RichTextEditor } 