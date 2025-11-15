import Image from 'next/image'
import plusIcon from "@/public/icon-plus.svg"

export default function AddNewNote() {
    return (
        <button className='fixed bg-primary w-13 h-13 rounded-full bottom-20 right-5 lg:hidden'>
            <Image src={plusIcon} alt='icon' className='mx-auto' />
        </button>
    )
}
