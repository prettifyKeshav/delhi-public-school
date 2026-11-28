"use client";

import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const growData = [
    {
        id: 1,
        title: "Professional Growth",
        desc: "Continue to learn, reflect and strengthen your practice through professional learning opportunities, collaborative planning and meaningful feedback.",
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 3v18h18" />
                <path d="M7 14l4-4 3 3 5-6" />
            </svg>
        ),
    },
    {
        id: 2,
        title: "A Culture of Collaboration",
        desc: "Work with colleagues who value shared ideas, professional respect and the belief that great teaching grows stronger when educators learn from one another.",
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="8" r="3" />
                <circle cx="15" cy="8" r="3" />
                <path d="M3 19c0-3 2.7-5 6-5s6 2 6 5" />
                <path d="M15 14c2.8 0 5 1.8 5 4.5" />
            </svg>
        ),
    },
    {
        id: 3,
        title: "Space for Innovation",
        desc: "Bring thoughtful ideas into the classroom. Explore experiential learning, interdisciplinary connections, creative problem-solving and approaches that make learning meaningful for children.",
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 18h6" />
                <path d="M10 21h4" />
                <path d="M12 3a6 6 0 0 0-3.5 10.9c.7.5 1.2 1.3 1.3 2.1h4.4c.1-.8.6-1.6 1.3-2.1A6 6 0 0 0 12 3z" />
            </svg>
        ),
    },
    {
        id: 4,
        title: "Supportive Leadership",
        desc: "Grow alongside mentors and school leaders who listen, guide and empower educators to do their best work every day.",
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="12 2 15 8.5 22 9.3 17 14 18.2 21 12 17.5 5.8 21 7 14 2 9.3 9 8.5 12 2" />
            </svg>
        ),
    },
];

const DpsSpr = () => {
    const [swiperInstance, setSwiperInstance] = useState(null);
    const [isBeginning, setIsBeginning] = useState(true);
    const [isEnd, setIsEnd] = useState(false);

    const handleSlideChange = (swiper) => {
        setIsBeginning(swiper.isBeginning);
        setIsEnd(swiper.isEnd);
    };

    return (
        <section>
            <div className="dps-spr">
                <div className="container">
                    <div className="heading">
                        <h2>Why Grow With DPS SPR?</h2>
                    </div>

                    <div className="dps-spr-slider-wrap">
                        <button
                            type="button"
                            className="dps-spr-nav-btn prev"
                            onClick={() => swiperInstance?.slidePrev()}
                            disabled={isBeginning}
                            aria-label="Previous slide"
                        >
                            &#8249;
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
                            className="dps-spr-swiper"
                        >
                            {growData.map((item) => (
                                <SwiperSlide key={item.id}>
                                    <div className="grow-card">
                                        <span className="grow-icon" aria-hidden="true">
                                            {item.icon}
                                        </span>
                                        <h3>{item.title}</h3>
                                        <p>{item.desc}</p>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>

                        <button
                            type="button"
                            className="dps-spr-nav-btn next"
                            onClick={() => swiperInstance?.slideNext()}
                            disabled={isEnd}
                            aria-label="Next slide"
                        >
                            &#8250;
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default DpsSpr;
