"use client";

import Image from "next/image";
import classNames from "classnames";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";
import { ArrowUp } from "lucide-react";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

interface Props {
  images: string[];
  cssClasses?: string;
}

export default function PortfolioSlider({ images, cssClasses }: Props) {
  return (
    <div className={classNames(cssClasses)}>
      <div className="relative">
        <button className="hidden desktop:flex absolute z-10 left-4 top-[calc(50%-16px)] -translate-y-1/2 bg-white/70 border-2 border-blue rounded-md p-2 desktop:hover:cursor-pointer desktop:hover:bg-white/90 ease-in-out duration-300 swiper-portfolio-prev">
          <ArrowUp
            color="#293458"
            className="-rotate-90"
            size={20}
            strokeWidth={2}
          />
        </button>

        <div className="overflow-hidden">
          <Swiper
            spaceBetween={16}
            slidesPerView={1}
            breakpoints={{
              800: { slidesPerView: 2 },
            }}
            modules={[Pagination, Navigation]}
            pagination={{ dynamicBullets: true, clickable: true }}
            navigation={{
              prevEl: ".swiper-portfolio-prev",
              nextEl: ".swiper-portfolio-next",
            }}
          >
            {images.map((image, index) => (
              <SwiperSlide key={image} className="pb-8">
                <Image
                  src={image}
                  alt={`A&I Sheeting - Project image ${index + 1}`}
                  width={800}
                  height={1000}
                  className="object-cover w-full aspect-video"
                  loading={index < 1 ? "eager" : "lazy"}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <button className="hidden desktop:flex absolute z-10 right-4 top-[calc(50%-16px)] -translate-y-1/2 bg-white/70 border-2 border-blue rounded-md p-2 desktop:hover:cursor-pointer desktop:hover:bg-white/90 ease-in-out duration-300 swiper-portfolio-next">
          <ArrowUp
            color="#293458"
            className="rotate-90"
            size={20}
            strokeWidth={2}
          />
        </button>
      </div>
    </div>
  );
}
