"use client"
import { useContextNotes } from '@/app/ContextNotes'
import StatusMsg from '../sidebar-status/StatusMsg'
import SingleNote from './SingleNote'

export default function ListOfNotes() {
    const { notes, setActiveNote } = useContextNotes()
    if (notes.length > 0) {
        return (
            <section className='my-4 py-3'>
                {notes.map(note => <SingleNote
                    key={note.id}
                    title={note.title}
                    date={note.date}
                    tag={note.tag}
                    id={note.id}
                    description={''}
                    onNoteActive={() => setActiveNote(note.id)} />)}
            </section>
        )
    } else {
        return <StatusMsg />
    }
}
