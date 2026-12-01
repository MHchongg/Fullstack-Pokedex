import Image from "next/image";

interface IStaticBannerProps {
    imgSrc: string;
}

export default function StaticBanner({ imgSrc }: IStaticBannerProps) {
    return (
        <div className="relative flex-1 overflow-hidden rounded-md">
            <Image
                src={imgSrc}
                alt="Static banner"
                fill
                sizes="30vw"
                className="object-cover transition-transform duration-300 hover:scale-105"
                loading="eager"
            />
        </div>
    );
}
