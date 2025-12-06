"use client"

import { useContextNotes } from "@/app/ContextNotes"

export default function ListOfTag() {
    const { notes } = useContextNotes()
    const tags = [...new Set(notes.map(note => note.tag).flat().toString().split(","))]
    return (
        <section className="flex justify-start outline-0 mt-4 items-center gap-2">
            {tags.map(tag => <button key={tag} className="bg-gray-200 py-1 px-2 lowercase rounded  text-[10px]">{tag}</button>)}
        </section>
    )
}
