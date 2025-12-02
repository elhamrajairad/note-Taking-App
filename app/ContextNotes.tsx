"use client"
import React, { createContext, useContext, useEffect, useState } from "react";
import { INewNoteProps } from "./components/form-create-note/CreateNoteForm";
import { v4 as uuidv4 } from 'uuid';


export interface ISingleNoteProps {
    id: string
    title: string,
    description: string
    tag: string
    date: string
}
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

    //notes
    notes: ISingleNoteProps[]
    handlerSetNewNote: (note: INewNoteProps) => void
}

export const ContextNotes = createContext<IContextNotesProps | null>(null)
export function useContextNotes() {
    const useNotes = useContext(ContextNotes)
    if (!useNotes) throw new Error("context must be wrap by provider")
    return useNotes
}

export function ProviderNotes({ children }: { children: React.ReactNode }) {
    // manage tabs:
    const [active, setToggleTab] = useState<string>("all")
    const [activeTabMobileApp, setActiveTabMobileApp] = useState<string>("home")
    const [newNoteStatus, setNewNoteStatusToggle] = useState<boolean>(false)
    const [settingStatus, setSettingStatus] = useState<boolean>(false)
    const [activeTabSetting, setTabActiveSetting] = useState<string>("font")
    //manage notes:
    const [notes, setNotes] = useState<ISingleNoteProps[]>([])
    function handlerSetNewNote(note: INewNoteProps) {
        if (!note.title.trim()) return

        const now = new Date()
        const formattedDate = now.toLocaleString('en-US', {
            year: "numeric",
            month: 'short',
            day: 'numeric',
        });

        // ایجاد یک یادداشت جدید با تمام مقادیر به‌روز شده
        const newNoteToAdd: ISingleNoteProps = {
            id: uuidv4(),
            title: note.title,
            description: note.description,
            tag: note.tag,
            date: formattedDate
        }

        setNotes(prev => ([...prev, newNoteToAdd]))
    }

    useEffect(() => {
        const savedNotes = localStorage.getItem("notes")
        if (savedNotes) {
            try {
                const parsedNotes = JSON.parse(savedNotes)
                if (Array.isArray(parsedNotes)) {
                    setNotes(parsedNotes)
                }
            } catch (error) {
                console.error("Failed to parse saved notes:", error)
            }
        }
    }, [])

    useEffect(() => {
        localStorage.setItem("notes", JSON.stringify(notes))
    }, [notes])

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
        setActiveTabMobileApp,
        notes,
        handlerSetNewNote
    }}>{children}</ContextNotes.Provider>
}

