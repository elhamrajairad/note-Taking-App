import Image from 'next/image'

import arrow from "@/public/arrow.svg"
interface ITabSidebarProps {
    src: string
    title: string
    className?: string
}

export default function TabSidebar({ src, title, className }: ITabSidebarProps) {
    return (
        <section className={`flex justify-start items-center gap-2 py-2 px-1 rounded hover:bg-gray-100 hover:cursor-pointer ${className}`}>
            <Image src={src} alt='' width={20} height={20} />
            <p className='capitalize hidden xl:block text-sm'>{title}</p>
            <Image src={arrow} alt='icon' className='ml-auto hidden' />
        </section>
    )
}
