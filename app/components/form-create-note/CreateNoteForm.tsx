"use client"
import Image from 'next/image'
import tagIcon from "@/public/tag.svg"
import clockIcon from "@/public/icon-clock.svg"
import { useContextNotes } from '@/app/ContextNotes'
import { useState } from 'react'

export interface ISingleNoteProps {
    id: number
    title: string,
    description: string
    tag: string
    date: string
}

export default function CreateNoteForm() {
    const { newNoteStatus, setNewNoteStatusToggle, handlerSetNewNote } = useContextNotes()
    const [note, setNote] = useState<ISingleNoteProps>({
        id: 0,
        title: "",
        description: "",
        tag: "",
        date: ""
    })

    function handlerSetNote() {
        if (!note.title.trim()) return

        const now = new Date()
        const formattedDate = now.toLocaleString('en-US', {
            year: "numeric",
            month: 'short',
            day: 'numeric',
        });

        // ایجاد یک یادداشت جدید با تمام مقادیر به‌روز شده
        const newNoteToAdd: ISingleNoteProps = {
            id: Math.ceil(Math.random() * 10000),
            title: note.title,
            description: note.description,
            tag: note.tag,
            date: formattedDate
        }

        handlerSetNewNote(newNoteToAdd)
        setNewNoteStatusToggle(false)

        // ریست فرم
        setNote({ id: 0, title: "", description: "", tag: "", date: "" })
    }


    if (!newNoteStatus) return null

    return (
        <section className='p-4 col-span-1 xl:col-span-4'>
            <input
                type="text"
                placeholder='Enter a title ...'
                className='text-3xl font-bold p-2 placeholder:text-2xl placeholder:text-gray-300 placeholder:font-bold w-full outline-none'
                value={note.title}
                onChange={(e) => setNote(prev => ({ ...prev, title: e.target.value }))}
            />
            <label htmlFor='tag' className='flex justify-start items-center gap-20 text-sm my-3 overflow-x-hidden text-[12px]'>
                <section className='flex justify-between items-center gap-2'>
                    <Image src={tagIcon} alt='' width={20} height={20} />
                    <label htmlFor='tag'>tags</label>
                </section>
                <input
                    type='text'
                    id='tag'
                    className='outline-none'
                    onChange={(e) => setNote(prev => ({ ...prev, tag: e.target.value }))}
                    placeholder='add tags separate by commas (e.g work, planning)'
                />
            </label>
            <label htmlFor='date' className='flex justify-start items-center gap-20 text-[12px]'>
                <section className='flex justify-between items-center gap-2'>
                    <Image src={clockIcon} alt='' width={20} height={20} />
                    <label>Last Edited</label>
                </section>
                <p className='text-[12px]'>not yet saved</p>
            </label>
            <textarea
                placeholder='start typing your note here'
                className='my-5 resize-none outline-none placeholder:text-gray-400 placeholder:text-[12px]'
                cols={120}
                rows={25}
                value={note.description}
                onChange={(e) => setNote(prev => ({ ...prev, description: e.target.value }))}
            ></textarea>
            <button
                className='bg-black text-sm text-white rounded py-2 px-4 block hover:bg-black/80 disabled:opacity-50'
                type='button'
                onClick={handlerSetNote}
                disabled={!note.title.trim()}
            >
                submit
            </button>
        </section>
    )
}