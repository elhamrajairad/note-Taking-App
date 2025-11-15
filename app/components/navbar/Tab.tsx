import React from 'react'
import Image from 'next/image'
interface ITabProps {
    src: string
    label: string
}

export default function Tab({ src, label }: ITabProps) {
    return (
        <button className='transition-transform duration-600 ease-in-out focus:scale-110 flex flex-col items-center justify-center gap-1'>
            <Image src={src} alt='icon' />
            <p className='hidden md:block  text-center text-grayShadow text-[0.7rem]'>{label}</p>
        </button>
    )
}
