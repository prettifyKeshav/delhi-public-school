"use client";
import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const JoyOfBecoming = () => {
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
            title: "Innovation Challenges",
            image: "/assets/images/home/1.avif",
        },
        {
            id: 2,
            title: "Passion Projects",
            image: "/assets/images/home/2.avif",
        },
        {
            id: 3,
            title: "Student Enterprises",
            image: "/assets/images/home/3.avif",
        },
        {
            id: 4,
            title: "Robotics & STEM Labs",
            image: "/assets/images/home/1.avif",
        },
        {
            id: 5,
            title: "Creative Arts Studios",
            image: "/assets/images/home/2.avif",
        },
        {
            id: 6,
            title: "Leadership & MUN",
            image: "/assets/images/home/3.avif",
        },
    ];

    const handleSlideChange = (swiper) => {
        setIsBeginning(swiper.isBeginning);
        setIsEnd(swiper.isEnd);
    };

    return (
        <section className="home-secA home-joy-section">
            <div className="container">
                <div className="heading">
                    <h2>The Joy of Becoming</h2>
                    <p>
                        At DPS SPR, childhood is filled with experiences that shape confidence, character, and curiosity.
                    </p>
                </div>

                <div className="joy-swiper-wrapper">
                    {mounted ? (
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
                                            <Image
                                                src={item.image}
                                                alt={item.title}
                                                fill
                                                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 50vw, 33vw"
                                                priority={idx < 3}
                                            />
                                            <h3>{item.title}</h3>
                                        </figure>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    ) : (
                        <div className="joy-static-grid">
                            {cardsData.slice(0, 3).map((item) => (
                                <div key={item.id} className="joy-card">
                                    <figure>
                                        <Image
                                            src={item.image}
                                            alt={item.title}
                                            fill
                                            sizes="33vw"
                                            priority
                                        />
                                        <h3>{item.title}</h3>
                                    </figure>
                                </div>
                            ))}
                        </div>
                    )}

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
        </section>
    );
};

export default JoyOfBecoming;
