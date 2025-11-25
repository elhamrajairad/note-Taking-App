import Image from 'next/image'
import React from 'react'
import fontIcon from "@/public/sanserif.svg"

export default function Box() {
    return (
        <section className='flex justify-start items-center border border-gray-300 rounded-lg p-4 w-110 gap-2 my-2'>
            <section className='rounded-lg border border-gray-300 p-2'>
                <Image src={fontIcon} alt='icon' />
            </section>
            <section className='text-sm leading-4'>
                <h3 className='font-bold'>title</h3>
                <small>description</small>
            </section>
            <input type='radio' className='ml-auto' />
        </section>
    )
}
