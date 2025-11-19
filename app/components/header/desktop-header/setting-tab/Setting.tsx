import Image from 'next/image'
import settingIcon from "@/public/setting.svg"
export default function Setting() {
    return (
        <button>
            <Image src={settingIcon} alt='icon' />
        </button>
    )
}
