"use client"

import { useContextNotes } from "@/app/ContextNotes"
import StatusMsg from "../desktop-main/sidebar-status/StatusMsg"
import SearchBox from "../header/desktop-header/search-note/SearchBox"
import SettingMain from "../desktop-main/setting-main/SettingMain"

export default function MobileMain() {
    const { activeTabMobileApp } = useContextNotes()
    return (
        <section className="lg:hidden p-5">
            {activeTabMobileApp == "home" && <StatusMsg />}
            {activeTabMobileApp == "search" && <SearchBox />}
            {activeTabMobileApp == "tag" && <p>tag</p>}
            {activeTabMobileApp == "settings" && <SettingMain />}
            {activeTabMobileApp == "archive" && <p>archive</p>}
        </section>
    )
}
