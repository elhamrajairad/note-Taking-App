import React from 'react'
import SearchBox from './search-note/SearchBox'
import Setting from './setting-tab/Setting'

export default function DesktopHeader() {
    return (
        <section className='hidden lg:block px-5 py-3'>
            <section className='flex justify-between items-center'>
                <h1 className='text-2xl font-bold mr-auto'>All Notes</h1>
                <SearchBox />
                <Setting />
            </section>

        </section>
    )
}
