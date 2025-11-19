import Image from 'next/image'
import logo from "@/public/logo.svg"
import TabSidebar from './TabSidebar'
import homeIcon from "@/public/home.svg"
import archiveIcon from "@/public/archive.svg"
export default function Sidebar() {
    return (
        <aside className='lg:col-span-1   border-r border-gray-200 h-svh p-4 py-7 '>
            <Image src={logo} alt='logo' width={110} height={110} />
            <section className='my-6'>
                <TabSidebar src={homeIcon} title='all notes' />
                <TabSidebar src={archiveIcon} title='archive note' />
            </section>
            <section className='pt-4 border-t border-gray-200'>
                <h2>Tags</h2>
            </section>
        </aside>
    )
}
