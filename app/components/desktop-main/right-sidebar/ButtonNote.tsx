import Image from 'next/image'
interface IButtonNoteProp {
    src: string
    title: string
    onClickHandler?: () => void

}
export default function ButtonNote({ src, title, onClickHandler }: IButtonNoteProp) {
    return (
        <button
            onClick={onClickHandler}
            className='flex justify-center text-sm items-center gap-2 rounded shadow-[0px_0px_0px_1px_#DADADA] w-full py-2 my-3'>
            <Image src={src} alt='icon' width={18} height={18} />
            <p>{title}</p>
        </button>
    )
}
