import { ProviderNotes } from '../ContextNotes'
import AddNewNote from './add-new-note/AddNewNote'
import DesktopMain from './desktop-main/DesktopMain'
import MobileHeader from './header/MobileHeader'
import MobileMain from './mobile-main/MobileMain'
import MobileNav from './navbar/MobileNav'

export default function MainLayout() {
    return (
        <ProviderNotes>
            <main>
                <AddNewNote />
                <MobileHeader />
                <DesktopMain />
                <MobileMain />
                <MobileNav />
            </main>
        </ProviderNotes>
    )
}
