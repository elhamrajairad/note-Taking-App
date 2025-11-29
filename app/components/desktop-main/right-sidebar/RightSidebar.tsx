"use client"
import { useContextNotes } from '@/app/ContextNotes'
import ButtonNote from './ButtonNote'
import archiveIcon from "@/public/archive.svg"
import deleteIcon from "@/public/delete.svg"

export default function RightSidebar() {
    const { newNoteStatus } = useContextNotes()
    return (
        <aside className={`col-span-1 border-l border-gray-200 ${newNoteStatus ? "block" : "hidden"} p-4`}>
            <ButtonNote src={archiveIcon} title='archive note' />
            <ButtonNote src={deleteIcon} title='delete note' />
        </aside>
    )
}
