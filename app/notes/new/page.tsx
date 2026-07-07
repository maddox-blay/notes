'use client'

import dynamic from 'next/dynamic'
import { Suspense } from 'react'
import { NoteDetailsForm } from './form'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { useState, useRef } from 'react'
import { MDXEditorMethods } from '@mdxeditor/editor'
import { createNote } from './actions'
import { toast } from 'sonner'
const EditorComp = dynamic(() => import('@/app/notes/editerComponent'), { ssr: false })

const markdown = ``

export default function Home() {
  const [showDialog, setShowDialog] = useState(false)

  function handleSave(){
    setShowDialog(true)
  }

  return (
    <>
    <div style={{border: '1px solid black'}}>
      <Suspense fallback={null}>
        <EditorComp markdown={markdown} onSave={handleSave} />
      </Suspense>
    </div>
    <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="border-none shadow-none p-0">
            <NoteDetailsForm/>
        </DialogContent>
    </Dialog>
    </>
  )
}