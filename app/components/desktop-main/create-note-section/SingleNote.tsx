import { ISingleNoteProps } from '../../form-create-note/CreateNoteForm'

export default function SingleNote({ date, title, tag }: ISingleNoteProps) {
    console.log(tag.split(","))
    return (
        <section className='flex flex-col items-left gap-3'>
            <h2 className='text-md font-bold'>{title}</h2>
            <section className='flex justify-start items-center gap-2'>
                {tag.split(",").map(tag => <small key={tag} className='py-px px-2 rounded bg-gray-200 w-fit text-[10px] '>{tag}</small>)}
            </section>
            <small className='w-fit text-[10px]'>{date}</small>

        </section>
    )
}
