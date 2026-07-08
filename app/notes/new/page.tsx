'use client'

import dynamic from 'next/dynamic'
import { Suspense } from 'react'
import { NoteDetailsForm } from './form'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { useState, useRef } from 'react'
import { MDXEditorMethods } from '@mdxeditor/editor'
import { createNote } from './actions'
import { toast } from 'sonner'
import { title } from 'node:process'
const EditorComp = dynamic(() => import('@/app/notes/editerComponent'), { ssr: false })

const markdown = ``

export default function Home() {
  const mdxEditorRef = useRef<MDXEditorMethods>(null)
  const [showDialog, setShowDialog] = useState(false)
  const [noteId, setNoteId] = useState<number | null>(null);


  function handleSave(){
    if(!noteId){
      setShowDialog(true);
    }
  }

  function getContent(){
    const content = mdxEditorRef.current?.getMarkdown() ?? "";
    return content;
  }

  async function getNote(id: number){
    setNoteId(id);
    setShowDialog(false);
  }

  return (
    <>
    <div style={{border: '1px solid black'}}>
      <Suspense fallback={null}>
        <EditorComp markdown={markdown} onSave={handleSave} editorRef={mdxEditorRef} />
      </Suspense>
    </div>
    <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="border-none shadow-none p-0">
            <NoteDetailsForm getContent={getContent} getNote={getNote}/>
        </DialogContent>
    </Dialog>
    </>
  )
}