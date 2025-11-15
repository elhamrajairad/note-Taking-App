import React from 'react'
import MobileNav from './navbar/MobileNav'
import DesktopNav from './header/desktop-header/DesktopHeader'
import MobileHeader from './header/MobileHeader'
import AddNewNote from './add-new-note/AddNewNote'

export default function MainLayout() {
    return (
        <main>
            <AddNewNote />
            <MobileHeader />
            <DesktopNav />
            <MobileNav />
        </main>
    )
}
