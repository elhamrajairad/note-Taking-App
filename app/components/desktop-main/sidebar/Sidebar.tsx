"use client"
import Image from 'next/image'
import logo from "@/public/logo.svg"
import TabSidebar from './TabSidebar'
import homeIcon from "@/public/home.svg"
import archiveIcon from "@/public/archive.svg"
import { useContextNotes } from '@/app/ContextNotes'
import ListOfTag from './ListOfTag'

export default function Sidebar() {
    const titleTabs = [
        { id: 1, title: "all", src: homeIcon },
        { id: 2, title: "archive", src: archiveIcon }

    ]
    const { active, setToggleTab, setSettingStatus } = useContextNotes()
    function handlerToggleTab(tab: string) {
        setToggleTab(tab)
        setSettingStatus(false)

    }

    return (
        <aside className='lg:col-span-1   border-r border-gray-200 h-svh p-4 py-7 '>
            <Image src={logo} alt='logo' width={110} height={110} />
            <section className='my-6'>
                {titleTabs.map(tab =>
                    <TabSidebar
                        src={tab.src}
                        title={tab.title}
                        key={tab.id}
                        setActiveTab={() => handlerToggleTab(tab.title)}
                        activeTab={tab.title === active}
                    />)}

            </section>
            <section className='pt-4 border-t border-gray-200'>
                <h2>Tags</h2>
                <ListOfTag />
            </section>
        </aside>
    )
}
