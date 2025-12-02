"use client"
import { ISingleNoteProps } from "@/app/ContextNotes";

export default function SingleNote({ date, title, tag, id, onNoteActive }: ISingleNoteProps & { onNoteActive: () => void }) {

    return (
        <button
            className='flex flex-col items-left gap-3 border-b border-gray-300 py-5 px-2 hover:bg-gray-100 w-full text-left'
            onClick={onNoteActive}
        >
            <h2 className='text-md font-bold'>{title}</h2>
            <section className='flex justify-start items-center gap-2'>
                {tag.split(",").map(tag => <small key={tag} className='py-px px-2 rounded bg-gray-200 w-fit text-[10px] '>{tag}</small>)}
            </section>
            <small className='w-fit text-[10px]'>{date}</small>
        </button>
    )
}
