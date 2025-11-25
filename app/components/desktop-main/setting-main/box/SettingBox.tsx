import React from 'react'
import Box from './Box'

export default function SettingBox() {
    return (
        <section className=''>
            <section className='mb-4'>
                <h2 className='font-bold text-sm'>Font Theme</h2>
                <p className='text-[12px] font-medium'>Choose your font theme:</p>
            </section>
            <section>
                <Box />
                <Box />
                <Box />
            </section>
            <button className='mt-4 bg-primary text-white rounded hover:bg-black py-2 px-4 text-sm text-left'>Apply changes</button>
        </section>
    )
}
