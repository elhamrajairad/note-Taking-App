import Image from 'next/image'
import plusIcon from "@/public/icon-plus.svg"
export default function CreateNoteButton() {
    return (
        <button
            className='rounded-full bg-primary text-white flex justify-center items-center text-sm font-medium gap-1  w-full py-1 hover:bg-black cursor-pointer'>
            + Create Note
        </button>
    )
}
