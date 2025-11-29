"use client"
import Image from 'next/image'
import tagIcon from "@/public/tag.svg"
import clockIcon from "@/public/icon-clock.svg"
import { useContextNotes } from '@/app/ContextNotes'

export default function CreateNoteForm() {
    const { newNoteStatus, setNewNoteStatusToggle } = useContextNotes()
    return (
        <section className='p-4 col-span-1 xl:col-span-4'>
            <section className={`${newNoteStatus ? "" : "hidden"}`}>
                <input type="text" placeholder='Enter a title ...'
                    className='text-3xl font-bold  p-2 placeholder:text-2xl placeholder:text-gray-300 placeholder:font-bold w-full outline-none' />
                <label htmlFor='tag' className='flex justify-start items-center gap-20 text-sm my-3 overflow-x-hidden text-[12px]'>
                    <section className='flex justify-between items-center gap-2'>
                        <Image src={tagIcon} alt='' width={20} height={20} />
                        <p >tags</p>
                    </section>
                    <input type='text' id='tag' placeholder='add tags separate by commas (e.g work,planning)' />
                </label>
                <label htmlFor='date' className='flex justify-start items-center gap-20 text-[12px] '>
                    <section className='flex justify-between items-center gap-2'>
                        <Image src={clockIcon} alt='' width={20} height={20} />
                        <p >Last Edited</p>
                    </section>
                    <p className='text-[12px]'>not yet saved</p>
                </label>
                <textarea placeholder='start typing your note here' className=' my-5 resize-none outline-none placeholder:text-gray-400 placeholder:text-[12px]' cols={120} rows={25}></textarea>
                <button
                    className='bg-black text-sm text-white rounded py-2 px-4 block hover:bg-black/80'

                    onClick={() => setNewNoteStatusToggle(false)}
                >submit</button>
            </section>

        </section>
    )
}
