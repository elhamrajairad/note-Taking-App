import DesktopHeader from '../header/desktop-header/DesktopHeader'
import Sidebar from './sidebar/Sidebar'

export default function DesktopMain() {
    return (
        <main className=' grid-cols-8 hidden lg:grid'>
            <Sidebar />
            <section className=' col-span-7'>
                <DesktopHeader />
                <section className='grid grid-cols-6 border-t border-gray-200'>
                    <aside className='col-span-1 border-r border-gray-200 h-svh'>create note sec</aside>
                    <section className='col-span-5 '>main</section>
                </section>
            </section>
        </main>
    )
}
