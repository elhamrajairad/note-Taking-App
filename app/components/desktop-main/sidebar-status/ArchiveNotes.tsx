"use client"
import { useContextNotes } from '@/app/ContextNotes'
import SingleNote from '../create-note-section/SingleNote'
import StatusMsg from './StatusMsg'

export default function ArchiveNotes() {
    const { archiveNotes } = useContextNotes()
    console.log(archiveNotes)
    if (archiveNotes.length > 0) {
        return <section>
            {archiveNotes.map(note => <SingleNote
                date={note.date}
                key={note.id}
                id={note.id}
                title={note.title}
                description={note.description}
                tag={note.tag}
                onNoteActive={() => console.log("object")} />)}
        </section>
    } else {
        <StatusMsg />
    }
}
