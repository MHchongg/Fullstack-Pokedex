import Image from "next/image";

interface ISideImageProps {
    position: "left" | "right";
    imgSrc: string;
}

export default function SideImage({ position, imgSrc }: ISideImageProps) {
    return (
        <aside className="sticky top-5 h-[min(60vh,520px)] self-start overflow-hidden rounded-md bg-gray-100 max-sm:hidden">
            <div className="relative h-full w-full">
                <Image
                    src={imgSrc}
                    fill
                    alt={`${position} Pokédex decorative image`}
                    className="object-cover"
                    sizes="(max-width: 768px) 0px, 20vw"
                    loading="eager"
                />
            </div>
        </aside>
    );
}
