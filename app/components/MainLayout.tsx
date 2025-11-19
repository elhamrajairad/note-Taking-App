import AddNewNote from './add-new-note/AddNewNote'
import DesktopMain from './desktop-main/DesktopMain'
import MobileHeader from './header/MobileHeader'
import MobileNav from './navbar/MobileNav'

export default function MainLayout() {
    return (
        <main>
            <AddNewNote />
            <MobileHeader />
            <DesktopMain />
            <MobileNav />
        </main>
    )
}
