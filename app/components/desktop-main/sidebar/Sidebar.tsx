import Image from 'next/image'
import logo from "@/public/logo.svg"
import TabSidebar from './TabSidebar'
export default function Sidebar() {
    return (
        <aside className='col-span-1  border-r border-gray-200 h-svh p-4 py-7 '>
            <Image src={logo} alt='logo' width={110} height={110} />
            <section className='my-6'>
                <TabSidebar />
                <TabSidebar />
            </section>
            <section className='pt-4 border-t border-gray-200'>
                <h2>Tags</h2>
            </section>
        </aside>
    )
}
