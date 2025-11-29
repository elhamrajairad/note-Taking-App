"use client"
import { useContextNotes } from '@/app/ContextNotes'
import CreateNoteForm from '../form-create-note/CreateNoteForm'
import RightSidebar from './right-sidebar/RightSidebar'
import SettingBox from './setting-main/box/SettingBox'

export default function Main() {
    const { active, settingStatus } = useContextNotes()
    if (active == "all") return <><CreateNoteForm /><RightSidebar /></>
    if (active == "archive") return <></>
    if (settingStatus == true) return <>
        <SettingBox />
    </>
}
