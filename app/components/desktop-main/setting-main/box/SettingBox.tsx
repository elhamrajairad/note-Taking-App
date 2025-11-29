"use client"
import { useContextNotes } from '@/app/ContextNotes'
import Box from './Box'
import sunIcon from "@/public/sun.svg"
import moonIcon from "@/public/moon.svg"
import sanSerifIcon from "@/public/sanserif.svg"
import monoSerifIcon from "@/public/mono.svg"
import monospaceIcon from "@/public/notoserif.svg"
const colorTheme = [
    { id: 1, title: "Light Mode", description: "Pick a clean and classic light theme", src: sunIcon },
    { id: 2, title: "Dark Mode", description: "Select a sleek and modern dark theme", src: moonIcon }
]
const fontTheme = [
    { id: 1, title: "Sans Serif", description: "Clean and modern, easy to read.", src: sanSerifIcon },
    { id: 2, title: "Mono Serif", description: "Classic and elegant for timeless feel.", src: monospaceIcon },
    { id: 3, title: "Monospace", description: "Code-like, great for technical vibe.", src: monoSerifIcon }
]
export default function SettingBox() {
    const { activeTabSetting } = useContextNotes()
    return (
        <section className='p-4'>
            <section className='mb-4'>
                <h2 className='font-bold text-sm'>{activeTabSetting == "font" ? "Font" : "Color"} Theme</h2>
                <p className='text-[12px] font-medium'>Choose your {activeTabSetting} theme:</p>
            </section>
            <section>
                {activeTabSetting == "font"
                    ?
                    <>
                        {fontTheme.map(font => <Box
                            key={font.id}
                            title={font.title}
                            description={font.description}
                            src={font.src} />)}

                    </> :
                    <>
                        {colorTheme.map(theme => <Box
                            key={theme.id}
                            title={theme.title}
                            description={theme.description} src={theme.src} />)}
                    </>

                }
            </section>
            <button className='mt-4 bg-primary text-white rounded hover:bg-black py-2 px-4 text-sm text-left'>Apply changes</button>
        </section>
    )
}
