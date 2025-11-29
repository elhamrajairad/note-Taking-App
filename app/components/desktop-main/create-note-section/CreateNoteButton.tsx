"use client"
import { useContextNotes } from "@/app/ContextNotes"
export default function CreateNoteButton() {
    const { setNewNoteStatusToggle, newNoteStatus } = useContextNotes()
    return (
        <button
            className='rounded-full bg-primary
             text-white flex justify-center items-center
              text-sm font-medium gap-1  w-full py-1
               hover:bg-black cursor-pointer'
            onClick={() => setNewNoteStatusToggle(true)}
        >
            + Create Note
        </button>
    )
}
