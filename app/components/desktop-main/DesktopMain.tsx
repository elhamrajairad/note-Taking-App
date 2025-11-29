import DesktopHeader from '../header/desktop-header/DesktopHeader'
import Main from './Main'
import SidebarStatus from './sidebar-status/SidebarStatus'
import Sidebar from './sidebar/Sidebar'

export default function DesktopMain() {
    return (
        <main className='hidden lg:grid grid-cols-8 overflow-x-hidden'>
            <Sidebar />
            <section className='lg:col-span-7'>
                <DesktopHeader />
                <section className='grid lg:grid-cols-2 xl:grid-cols-6 border-t border-gray-200'>
                    <aside className='col-span-1 border-r border-gray-200 h-svh py-4 px-6'>
                        <SidebarStatus />
                    </aside>
                    <Main />
                </section>
            </section>
        </main>
    )
}
