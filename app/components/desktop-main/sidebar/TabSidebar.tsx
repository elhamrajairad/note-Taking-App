import Image from 'next/image'

import arrow from "@/public/arrow.svg"
interface ITabSidebarProps {
    src: string
    title: string
    className?: string
    activeTab?: boolean
    setActiveTab?: () => void
}

export default function TabSidebar({ src, title, className, setActiveTab, activeTab }: ITabSidebarProps) {
    return (
        <section
            className={`flex justify-start items-center gap-2 py-2 px-1 rounded hover:bg-gray-100 hover:cursor-pointer ${activeTab ? "bg-gray-100" : ""} ${className}`}
            onClick={setActiveTab}
        >
            <Image src={src} alt='' width={20} height={20} />
            <p className='capitalize hidden xl:block text-sm'>{title} notes</p>
            <Image src={arrow} alt='icon' className={`ml-auto ${activeTab ? "" : "hidden"}`} width={20} height={20} />
        </section>
    )
}
