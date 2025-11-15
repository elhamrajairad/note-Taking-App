import Container from '../Container'
import homePic from "@/public/home.svg"
import searchPic from "@/public/search.svg"
import archivePic from "@/public/archive.svg"
import tagPic from "@/public/tag.svg"
import settingPic from "@/public/setting.svg"
import Tab from './Tab'
const menuIcons = [
    { src: homePic, alt: 'home' },
    { src: searchPic, alt: 'search' },
    { src: archivePic, alt: 'archive' },
    { src: tagPic, alt: 'tag' },
    { src: settingPic, alt: 'settings' }
]
export default function MobileNav() {
    return (
        <nav className='py-4 fixed bottom-0 w-full shadow-[0px_-1px_1px_-1px_rgba(66,68,90,1)] lg:hidden'>
            <Container>
                <section className='flex justify-between items-center'>
                    {menuIcons.map(icon => <Tab key={icon.alt} src={icon.src} label={icon.alt} />)}
                </section>
            </Container>
        </nav>
    )
}
