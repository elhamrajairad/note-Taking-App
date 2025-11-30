import Image from 'next/image'
import searchIcon from "@/public/search.svg"
export default function SearchBox() {
    return (
        <section className='border border-gray-200 flex items-center justify-start gap-2 p-2 rounded xs:w-80 lg:w-90 mr-4'>
            <Image src={searchIcon} alt="" height={20} width={20} />
            <input type="text" placeholder='search by content,tag or title....' className='outline-none w-[18rem] placeholder:text-[12px] placeholder:text-gray-400' />
        </section>
    )
}
