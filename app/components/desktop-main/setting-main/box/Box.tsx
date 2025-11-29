import Image from 'next/image'

interface IBoxProps {
    title: string
    src: string
    description: string
}
export default function Box({ description, src, title }: IBoxProps) {
    return (
        <section className='flex justify-start items-center border border-gray-300 rounded-lg p-4 w-110 gap-4 my-2'>
            <section className='rounded-lg border border-gray-300 p-2'>
                <Image src={src} alt='icon' />
            </section>
            <section className='text-sm leading-4'>
                <h3 className='font-bold text-[12px]'>{title}</h3>
                <small>{description}</small>
            </section>
            <input type='radio' className='ml-auto' />
        </section>
    )
}
