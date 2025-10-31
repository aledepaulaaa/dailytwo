import Image from "next/image"

interface LogoProps {
    size: number
}

export default function LogoDailyTwo({ size }: LogoProps ) {
    return (
        <Image
            src="/svg/dailytwo.svg"
            width={100}
            height={100}
            alt="Logo Daily Two"
            priority={true}
            style={{ width: size, height: "100%" }}
        />
    )
}