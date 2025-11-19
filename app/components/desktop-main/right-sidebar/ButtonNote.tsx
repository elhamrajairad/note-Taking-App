import Image from 'next/image'
interface IButtonNoteProp {
    src: string
    title: string
}
export default function ButtonNote({ src, title }: IButtonNoteProp) {
    return (
        <button className='flex justify-center text-sm items-center gap-2 rounded shadow-[0px_0px_0px_1px_#DADADA] w-full py-2 my-3'>
            <Image src={src} alt='icon' width={18} height={18} />
            <p>{title}</p>
        </button>
    )
}
