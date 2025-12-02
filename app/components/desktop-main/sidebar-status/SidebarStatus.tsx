"use client"
import { useContextNotes } from '@/app/ContextNotes'
import CreateNoteButton from '../create-note-section/CreateNoteButton'
import ListOfNotes from '../create-note-section/ListOfNotes'
import SettingMain from '../setting-main/SettingMain'
import ArchiveNotes from './ArchiveNotes'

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
                    : <ArchiveNotes />
            }

        </section>
    )
}
