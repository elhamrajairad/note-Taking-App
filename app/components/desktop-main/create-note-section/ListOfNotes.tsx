"use client"
import { useContextNotes } from '@/app/ContextNotes'
import StatusMsg from '../sidebar-status/StatusMsg'
import SingleNote from './SingleNote'

export default function ListOfNotes() {
    const { notes } = useContextNotes()

    if (notes.length > 0) {
        return (
            <section className='border-b border-gray-300 my-2 py-3'>
                {notes.map(note => <SingleNote key={note.id} title={note.title} date={note.date} tag={note.tag} id={0} description={''} />)}
            </section>
        )
    } else {
        return <StatusMsg />
    }
}
