"use client";
import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const EkagraSecC = () => {
    const [mounted, setMounted] = useState(false);
    const [swiperInstance, setSwiperInstance] = useState(null);
    const [isBeginning, setIsBeginning] = useState(true);
    const [isEnd, setIsEnd] = useState(false);
    const paginationRef = useRef(null);

    useEffect(() => {
        setMounted(true);
    }, []);

    const cardsData = [
        {
            id: 1,
            title: "Observe Carefully",
            desc: "Observe carefully before rushing to conclusions.",
            image: "/assets/images/curriculum-pedagogy/details-pages/ekagra/ear.svg",
        },
        {
            id: 2,
            title: "Question Deeply",
            desc: "Ask why, how and what if; look for reasons, patterns and evidence.",
            image: "/assets/images/curriculum-pedagogy/details-pages/ekagra/ear.svg",
        },
        {
            id: 3,
            title: "Listen Actively",
            desc: "Listen actively to instructions, ideas and perspectives different from our own.",
            image: "/assets/images/curriculum-pedagogy/details-pages/ekagra/ear.svg",
        },
        {
            id: 4,
            title: "Observe Carefully",
            desc: "Observe carefully before rushing to conclusions.",
            image: "/assets/images/curriculum-pedagogy/details-pages/ekagra/ear.svg",
        },
        {
            id: 5,
            title: "Question Deeply",
            desc: "Ask why, how and what if; look for reasons, patterns and evidence.",
            image: "/assets/images/curriculum-pedagogy/details-pages/ekagra/ear.svg",
        },
        {
            id: 6,
            title: "Listen Actively",
            desc: "Listen actively to instructions, ideas and perspectives different from our own.",
            image: "/assets/images/curriculum-pedagogy/details-pages/ekagra/ear.svg",
        },
    ];

    const handleSlideChange = (swiper) => {
        setIsBeginning(swiper.isBeginning);
        setIsEnd(swiper.isEnd);
    };

    return (
        <section>
            <div className="ekagra-secC">
                <div className="container">
                    <div className="heading">
                        <h2>How Ekagra Grows</h2>
                    </div>

                    <div className="joy-swiper-wrapper">
                        <Swiper
                            modules={[Navigation, Pagination]}
                            pagination={{
                                type: "progressbar",
                                el: paginationRef.current,
                            }}
                            onBeforeInit={(swiper) => {
                                if (paginationRef.current) {
                                    swiper.params.pagination.el = paginationRef.current;
                                }
                            }}
                            onSwiper={(swiper) => {
                                setSwiperInstance(swiper);
                                setIsBeginning(swiper.isBeginning);
                                setIsEnd(swiper.isEnd);
                                if (swiper.pagination && paginationRef.current) {
                                    swiper.params.pagination.el = paginationRef.current;
                                    swiper.pagination.destroy();
                                    swiper.pagination.init();
                                    swiper.pagination.update();
                                }
                            }}
                            onSlideChange={handleSlideChange}
                            centeredSlides={true}
                            loop={true}
                            slidesPerView={3}
                            spaceBetween={20}
                            speed={700}
                            grabCursor={true}
                            breakpoints={{
                                0: {
                                    slidesPerView: 1.15,
                                    spaceBetween: 16,
                                },
                                640: {
                                    slidesPerView: 2,
                                    spaceBetween: 20,
                                },
                                1024: {
                                    slidesPerView: 3,
                                    spaceBetween: 28,
                                },
                            }}
                        >
                            {cardsData.map((item, idx) => (
                                <SwiperSlide key={item.id}>
                                    <div className="joy-card">
                                        <figure>
                                            <Image src={item.image} alt={item.title} width={24} height={24} ></Image>
                                        </figure>
                                        <h3>{item.title}</h3>
                                        <p>{item.desc}</p>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>

                        <div className="joy-controls-bar">
                            <button
                                type="button"
                                className={`joy-arrow-btn prev ${isBeginning ? "disabled" : ""}`}
                                onClick={() => swiperInstance?.slidePrev()}
                                disabled={isBeginning}
                                aria-label="Previous slide"
                            >
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                                    <path
                                        d="M15 18L9 12L15 6"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </button>

                            <div
                                ref={paginationRef}
                                className="joy-progress-track swiper-pagination"
                            />

                            <button
                                type="button"
                                className={`joy-arrow-btn next ${isEnd ? "disabled" : ""}`}
                                onClick={() => swiperInstance?.slideNext()}
                                disabled={isEnd}
                                aria-label="Next slide"
                            >
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                                    <path
                                        d="M9 18L15 12L9 6"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default EkagraSecC;
