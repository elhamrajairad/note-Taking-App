import Image from 'next/image'
import Container from '../Container'
import homePic from "@/public/home.svg"
import searchPic from "@/public/search.svg"
import archivePic from "@/public/archive.svg"
import tagPic from "@/public/tag.svg"
import settingPic from "@/public/setting.svg"

export default function MobileNav() {
    return (
        <nav className='py-4 fixed bottom-0 w-full shadow-[0px_-1px_1px_-1px_rgba(66,68,90,1)] lg:hidden'>
            <Container>
                <section className='flex justify-between items-center'>
                    <button className='transition-transform duration-600 ease-in-out focus:scale-120'>
                        <Image src={homePic} alt='icon' />
                    </button>
                    <button className='transition-transform duration-600 ease-in-out focus:scale-120'>
                        <Image src={searchPic} alt='icon' />
                    </button>
                    <button>
                        <Image src={archivePic} alt='icon' />
                    </button>
                    <button className='transition-transform duration-600 ease-in-out focus:scale-120'>
                        <Image src={tagPic} alt='icon' />
                    </button>
                    <button className='transition-transform duration-600 ease-in-out focus:scale-120'>
                        <Image src={settingPic} alt='icon' />
                    </button>
                </section>
            </Container>
        </nav>
    )
}
