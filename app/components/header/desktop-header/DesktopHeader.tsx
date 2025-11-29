import React from 'react'
import SearchBox from './search-note/SearchBox'
import Setting from './setting-tab/Setting'
import ActiveTitle from './ActiveTitle'

export default function DesktopHeader() {
    return (
        <section className='hidden lg:block px-5 py-3'>
            <section className='flex justify-between items-center'>
                <ActiveTitle />
                <SearchBox />
                <Setting />
            </section>
        </section>
    )
}
