"use client"
import { useContextNotes } from '@/app/ContextNotes'
import CreateNoteButton from '../create-note-section/CreateNoteButton'
import ListOfNotes from '../create-note-section/ListOfNotes'
import StatusMsg from './StatusMsg'
import SettingMain from '../setting-main/SettingMain'

export default function SidebarStatus() {
    const { active, settingStatus } = useContextNotes()
    return (
        <section className=''>
            {active == "all"
                ?
                <>
                    <CreateNoteButton />
                    <ListOfNotes />
                </>
                :
                settingStatus
                    ?
                    <SettingMain />
                    : <StatusMsg />
            }

        </section>
    )
}
