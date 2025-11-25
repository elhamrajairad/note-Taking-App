import TabSidebar from '@/app/components/desktop-main/sidebar/TabSidebar'
import React from 'react'
import sunIcon from "@/public/sun.svg"
import fontIcon from "@/public/font.svg"
import logoutIcon from "@/public/logout.svg"

export default function SidebarSetting() {
  return (
    <section>
      <TabSidebar src={sunIcon} title='color theme' />
      <TabSidebar src={fontIcon} title='font theme' />
      <section className=' border-t border-gray-200 my-2'>
        <TabSidebar src={logoutIcon} title='logout' className='mt-2' />
      </section>
    </section>
  )
}
