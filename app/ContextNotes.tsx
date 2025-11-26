"use client"
import React, { createContext, useContext } from "react";
interface IContextNotesProps {
    active: boolean
}

export const ContextNotes = createContext<IContextNotesProps | null>(null)
export function useContextNotes() {
    const useNotes = useContext(ContextNotes)
    if (!useNotes) throw new Error("context must be wrap by provider")
    return useNotes
}

export function ProviderNotes({ children }: { children: React.ReactNode }) {
    return <ContextNotes.Provider value={null}>{children}</ContextNotes.Provider>
}

