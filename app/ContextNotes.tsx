"use client"
import React, { createContext, useContext, useState } from "react";
interface IContextNotesProps {
    active: string
    setToggleTab: (active: string) => void
    newNoteStatus: boolean
    setNewNoteStatusToggle: (status: boolean) => void
    settingStatus: boolean
    setSettingStatus: (status: boolean) => void
    activeTabSetting: string
    setTabActiveSetting: (tabName: string) => void
    activeTabMobileApp: string
    setActiveTabMobileApp: (tab: string) => void
}

export const ContextNotes = createContext<IContextNotesProps | null>(null)
export function useContextNotes() {
    const useNotes = useContext(ContextNotes)
    if (!useNotes) throw new Error("context must be wrap by provider")
    return useNotes
}

export function ProviderNotes({ children }: { children: React.ReactNode }) {
    const [active, setToggleTab] = useState<string>("all")
    const [activeTabMobileApp, setActiveTabMobileApp] = useState<string>("home")
    const [newNoteStatus, setNewNoteStatusToggle] = useState<boolean>(false)
    const [settingStatus, setSettingStatus] = useState<boolean>(false)
    const [activeTabSetting, setTabActiveSetting] = useState<string>("font")
    return <ContextNotes.Provider value={{
        active,
        setToggleTab,
        newNoteStatus,
        setNewNoteStatusToggle,
        settingStatus,
        setSettingStatus,
        activeTabSetting,
        setTabActiveSetting,
        activeTabMobileApp,
        setActiveTabMobileApp
    }}>{children}</ContextNotes.Provider>
}

