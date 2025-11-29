"use client"
import TabSidebar from '@/app/components/desktop-main/sidebar/TabSidebar'
import { useContextNotes } from '@/app/ContextNotes'
import fontIcon from "@/public/font.svg"
import logoutIcon from "@/public/logout.svg"
import sunIcon from "@/public/sun.svg"
const tabs = [
  { id: 1, title: "font", src: fontIcon },
  { id: 2, title: "theme", src: sunIcon },
]

export default function SidebarSetting() {
  const { activeTabSetting, setTabActiveSetting } = useContextNotes()
  return (
    <section>
      {tabs.map(tab => <TabSidebar
        key={tab.id}
        title={tab.title}
        src={tab.src}
        setActiveTab={() => setTabActiveSetting(tab.title)}
        activeTab={activeTabSetting == tab.title} />)}
      <section className=' border-t border-gray-200 my-2'>
        <TabSidebar src={logoutIcon} title='logout' className='mt-2' />
      </section>
    </section>
  )
}
