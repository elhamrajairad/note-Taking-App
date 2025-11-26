"use client"
import React, { createContext, useContext, useState } from "react";
interface IContextNotesProps {
    active: string
    setToggleTab: (active: string) => void
}

export const ContextNotes = createContext<IContextNotesProps | null>(null)
export function useContextNotes() {
    const useNotes = useContext(ContextNotes)
    if (!useNotes) throw new Error("context must be wrap by provider")
    return useNotes
}

export function ProviderNotes({ children }: { children: React.ReactNode }) {
    const [active, setToggleTab] = useState<string>("all")
    return <ContextNotes.Provider value={{
        active,
        setToggleTab
    }}>{children}</ContextNotes.Provider>
}

