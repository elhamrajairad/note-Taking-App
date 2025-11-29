"use client"
import { useContextNotes } from '@/app/ContextNotes'
import SidebarSetting from '../../header/desktop-header/setting-tab/SidebarSetting'

export default function SettingMain() {
    const { settingStatus } = useContextNotes()
    return (
        <section className={`${settingStatus ? "" : "hidden"}`}>
            <SidebarSetting />
        </section>
    )
}
