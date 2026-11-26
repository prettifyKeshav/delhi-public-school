"use client";

import React from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, EffectCoverflow } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";

const data = [
    {
        id: 1,
        figureImage: "/assets/images/curriculum-pedagogy/details-pages/kirti/opportunities-slider/1.png",
        title: "Dance & Movement",
    },
    {
        id: 2,
        figureImage: "/assets/images/curriculum-pedagogy/details-pages/kirti/opportunities-slider/2.jpg",
        title: "Dance & Movement",
    },
    {
        id: 3,
        figureImage: "/assets/images/curriculum-pedagogy/details-pages/kirti/opportunities-slider/3.jpg",
        title: "Dance & Movement",
    },
    {
        id: 4,
        figureImage: "/assets/images/curriculum-pedagogy/details-pages/kirti/opportunities-slider/1.png",
        title: "Dance & Movement",
    },
    {
        id: 5,
        figureImage: "/assets/images/curriculum-pedagogy/details-pages/kirti/opportunities-slider/2.jpg",
        title: "Dance & Movement",
    },
];

const OpportunitiesExplore = () => {
    return (
        <section>
            <div className="opportunities-explore">
                <div className="container">
                    <div className="heading">
                        <h2>Opportunities to Explore</h2>
                    </div>

                    <div className="opportunities-swiper-wrapper">
                        <Swiper
                            modules={[
                                Navigation,
                                Pagination,
                                EffectCoverflow,
                            ]}
                            className="opportunities-swiper"
                            slidesPerView="auto"
                            spaceBetween={0}
                            speed={700}
                            centeredSlides
                            navigation={{
                                prevEl: ".opportunities-prev",
                                nextEl: ".opportunities-next",
                            }}
                            pagination={{
                                clickable: true,
                                el: ".opportunities-pagination",
                            }}
                            loop={true}
                            loopAdditionalSlides={2}
                            effect="coverflow"
                            coverflowEffect={{
                                rotate: -35,
                                stretch: 0,
                                depth: 160,
                                modifier: 1,
                                slideShadows: true,
                            }}
                            breakpoints={{
                                576: {
                                    spaceBetween: 10,
                                },
                                768: {
                                    spaceBetween: 20,
                                },
                                1200: {
                                    spaceBetween: 30,
                                },
                            }}
                        >
                            {data.concat(data).map((item, idx) => (
                                <SwiperSlide key={`${item.id}-${idx}`}>
                                    <div className="journey-Card">
                                        <figure>
                                            <Image
                                                src={item.figureImage}
                                                width={555}
                                                height={370}
                                                alt={item.title}
                                                sizes="(max-width: 767px) 88vw, 520px"
                                            />

                                            <figcaption>
                                                <h3>{item.title}</h3>
                                            </figcaption>
                                        </figure>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>

                        <button type="button" className="opportunities-prev white-btn" aria-label="Previous opportunity" >
                            &#8249;
                        </button>

                        <button type="button" className="opportunities-next white-btn" aria-label="Next opportunity" >
                            &#8250;
                        </button>

                        <div className="journey-swiper-controls">
                            <div className="journey-swiper-pagination opportunities-pagination" />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default OpportunitiesExplore;
