"use client"
import { useContextNotes } from '@/app/ContextNotes'
import React from 'react'

export default function ActiveTitle() {
    const { active } = useContextNotes()
    return (
        <h1 className='text-2xl font-bold mr-auto'>{active} Notes</h1>
    )
}
