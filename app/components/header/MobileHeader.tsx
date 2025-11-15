import Image from 'next/image'
import logo from "@/public/logo.svg"
import Container from '../Container'
export default function MobileHeader() {
    return (
        <header className='lg:hidden'>
            <Container className='bg-lightHeader py-4'>
                <Image src={logo} alt='logo' />
            </Container>
        </header>
    )
}
