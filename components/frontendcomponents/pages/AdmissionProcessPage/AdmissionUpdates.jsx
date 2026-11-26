"use client";

import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const updatesData = [
    {
        id: 1,
        num: "01",
        title: "Fill the application form & pay the registration fees",
    },
    {
        id: 2,
        num: "02",
        title: "Upload the required documents",
    },
    {
        id: 3,
        num: "03",
        title: "Interaction, Learner Assessment",
    },
    {
        id: 4,
        num: "04",
        title: "Admission Confirmation & Fee Submission",
    },
    {
        id: 5,
        num: "05",
        title: "Orientation & Welcome to DPS SPR",
    },
];

const AdmissionUpdates = () => {
    const [swiperInstance, setSwiperInstance] = useState(null);
    const [isBeginning, setIsBeginning] = useState(true);
    const [isEnd, setIsEnd] = useState(false);

    const handleSlideChange = (swiper) => {
        setIsBeginning(swiper.isBeginning);
        setIsEnd(swiper.isEnd);
    };

    return (
        <section className="admission-process-sec">
            <div className="container">
                <div className="heading">
                    <h2>Admission Updates</h2>
                </div>

                <div className="updates-slider-wrap">
                    <button
                        type="button"
                        className="updates-arrow-btn prev"
                        onClick={() => swiperInstance?.slidePrev()}
                        disabled={isBeginning}
                        aria-label="Previous slide"
                    >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path
                                d="M15 18L9 12L15 6"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </button>

                    <Swiper
                        modules={[Navigation]}
                        onSwiper={(swiper) => {
                            setSwiperInstance(swiper);
                            setIsBeginning(swiper.isBeginning);
                            setIsEnd(swiper.isEnd);
                        }}
                        onSlideChange={handleSlideChange}
                        loop={false}
                        slidesPerView={3}
                        spaceBetween={24}
                        speed={600}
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
                                spaceBetween: 24,
                            },
                        }}
                        className="updates-swiper"
                    >
                        {updatesData.map((item) => (
                            <SwiperSlide key={item.id}>
                                <div className="update-card">
                                    <p>{item.title}</p>
                                    <span className="step-num">{item.num}</span>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>

                    <button
                        type="button"
                        className="updates-arrow-btn next"
                        onClick={() => swiperInstance?.slideNext()}
                        disabled={isEnd}
                        aria-label="Next slide"
                    >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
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
        </section>
    );
};

export default AdmissionUpdates;
