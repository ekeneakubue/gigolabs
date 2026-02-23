"use client";

import { useState } from "react";
import Image from "next/image";

const neuSm = "rgba(255,255,255,0.55) -3px -3px 6px 0px, rgba(94,104,121,0.3) 3px 3px 6px 0px";
const neuInset = "inset rgba(255,255,255,0.4) -3px -3px 6px 0px, inset rgba(94,104,121,0.3) 3px 3px 6px 0px";
const neuLg = "rgba(255,255,255,0.55) -8px -8px 16px 0px, rgba(94,104,121,0.4) 8px 8px 16px 0px";

interface ProjectGalleryProps {
    title: string;
    mainImage: string;
    images: string[];
}

export function ProjectGallery({ title, mainImage: initialMain, images }: ProjectGalleryProps) {
    const [mainImage, setMainImage] = useState(initialMain);
    const allImages = [initialMain, ...images.filter(img => img !== initialMain)];

    return (
        <div className="flex flex-col-reverse md:flex-row gap-8">
            {/* Vertical Thumbnails Sidebar */}
            <div className="flex md:flex-col gap-4 overflow-x-auto md:overflow-y-auto pb-2 md:pb-0 scrollbar-hide flex-shrink-0 md:w-20">
                {allImages.map((img, idx) => (
                    <button
                        key={idx}
                        onClick={() => setMainImage(img)}
                        className={`relative aspect-square w-16 md:w-full overflow-hidden rounded-2xl transition duration-300 flex-shrink-0 ${mainImage === img ? 'ring-2 ring-blue-500 scale-95 shadow-inner' : 'hover:scale-105'}`}
                        style={{ boxShadow: mainImage === img ? neuInset : neuSm }}
                    >
                        <Image src={img} alt={`${title} thumb ${idx}`} fill className="object-cover" />
                    </button>
                ))}
            </div>

            {/* Main Hero Image */}
            <div className="relative flex-grow min-h-[300px] md:min-h-[600px] overflow-hidden rounded-[2.5rem] flex items-center justify-center px-4 py-2 md:px-8 md:py-4" style={{ background: "rgba(0,0,0,0.03)", boxShadow: neuLg }}>
                <Image
                    src={mainImage}
                    alt={title}
                    fill
                    className="object-contain transition-all duration-700 px-2 py-0 md:px-4 md:py-0"
                    priority
                />
            </div>
        </div>
    );
}
