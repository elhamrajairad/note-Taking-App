import React from 'react'
import MobileNav from './navbar/MobileNav'
import DesktopNav from './navbar/desktop-nav/DesktopNav'

export default function MainLayout() {
    return (
        <main>
            <DesktopNav />
            <MobileNav />
        </main>
    )
}
