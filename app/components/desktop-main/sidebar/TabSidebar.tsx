import Image from 'next/image'
import homeIcon from "@/public/home.svg"
import arrow from "@/public/arrow.svg"


export default function TabSidebar() {
    return (
        <section className='flex justify-start items-center gap-2 py-2 px-1 rounded hover:bg-gray-100 hover:cursor-pointer'>
            <Image src={homeIcon} alt='' width={20} height={20} />
            <p className='capitalize '>all notes</p>
            <Image src={arrow} alt='icon' className='ml-auto hidden' />
        </section>
    )
}
