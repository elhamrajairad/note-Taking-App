"use client"
import Image from 'next/image'
import settingIcon from "@/public/setting.svg"
import { useContextNotes } from '@/app/ContextNotes'
export default function Setting() {
    const { setSettingStatus, setToggleTab } = useContextNotes()
    function handlerToggleSettingBtn() {
        setSettingStatus(true)
        setToggleTab("setting")
    }
    return (
        <button onClick={handlerToggleSettingBtn}>
            <Image src={settingIcon} alt='icon' />
        </button>
    )
}
