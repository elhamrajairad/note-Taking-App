import CreateNoteForm from '../form-create-note/CreateNoteForm'
import DesktopHeader from '../header/desktop-header/DesktopHeader'
import SidebarSetting from '../header/desktop-header/setting-tab/SidebarSetting'
import CreateNoteButton from './create-note-section/CreateNoteButton'
import ListOfNotes from './create-note-section/ListOfNotes'
import RightSidebar from './right-sidebar/RightSidebar'
import SettingMain from './setting-main/SettingMain'
import Sidebar from './sidebar/Sidebar'

export default function DesktopMain() {
    return (
        <main className='hidden lg:grid grid-cols-8 overflow-x-hidden'>
            <Sidebar />
            <section className='lg:col-span-7'>
                <DesktopHeader />
                <section className='grid lg:grid-cols-3 xl:grid-cols-6 border-t border-gray-200'>
                    <aside className='col-span-1 border-r border-gray-200 h-svh py-4 px-6'>
                        <section className=''>
                            <CreateNoteButton />
                            <ListOfNotes />
                        </section>
                        <section className='hidden'>
                            <SidebarSetting />
                        </section>
                    </aside>
                    <CreateNoteForm />
                    <RightSidebar />
                </section>
            </section>
        </main>
    )
}
