"use client";

import { useEffect, useState } from "react";
import StaticBanner from "./StaticBanner";
import Image from "next/image";

const slides = [
    {
        imageSrc:
            "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=1000&q=85",
    },
    {
        imageSrc:
            "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1000&q=85",
    },
    {
        imageSrc:
            "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1000&q=85",
    },
];

export default function HeroBanner() {
    const [activeSlide, setActiveSlide] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveSlide((current) => (current + 1) % slides.length);
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    return (
        <section className="grid h-[22vh] min-h-40 max-h-64 shrink-0 grid-cols-[3fr_1.1fr] gap-4 max-sm:grid-cols-1">
            <div className="relative overflow-hidden rounded-md">
                <Image
                    src={slides[activeSlide].imageSrc}
                    alt={`Carousel slide ${activeSlide + 1}`}
                    fill
                    priority
                    sizes="(max-width: 640px) 100vw, 75vw"
                    className="object-cover transition-opacity duration-500"
                />

                <div className="absolute inset-0 bg-black/10" />

                <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2">
                    {slides.map((slide, index) => (
                        <button
                            key={slide.imageSrc}
                            onClick={() => setActiveSlide(index)}
                            aria-label={`Go to slide ${index + 1}`}
                            aria-current={activeSlide === index}
                            className={`h-1.5 rounded-full transition-all duration-300 ${
                                activeSlide === index
                                    ? "w-6 bg-amber-400"
                                    : "w-2 bg-white/80 hover:bg-white"
                            }`}
                        />
                    ))}
                </div>
            </div>

            <div className="flex flex-col gap-3 max-sm:hidden">
                <StaticBanner imgSrc="/banner1.jpg" />
                <StaticBanner imgSrc="/banner2.jpg" />
            </div>
        </section>
    );
}
