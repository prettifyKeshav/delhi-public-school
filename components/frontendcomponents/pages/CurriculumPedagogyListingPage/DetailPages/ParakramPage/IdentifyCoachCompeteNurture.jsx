"use client";

import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";

const carouselData = [
    {
        id: 1,
        title: "Rise After Setbacks",
        description:
            "Build resilience through recovery; reflect on setbacks and return to practice with renewed focus.",
        gradient: "linear-gradient(55.41deg, #A292FD 7.36%, #656DF6 52.83%, #3F5AA6 96.97%)",

        icon: (
            <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M48 20A20 20 0 1 0 52 34" />
                <polyline points="42 14 49 20 42 26" />
                <polygon points="33 22 25 34 32 34 30 44 39 31 32 31 33 22" fill="currentColor" stroke="none" />
            </svg>
        ),
    },
    {
        id: 2,
        title: "Discipline in Practice",
        description:
            "Prepare with discipline, practise consistently, respond to feedback and keep going when progress takes time.",
        gradient: "linear-gradient(55.41deg, #EE8E53 7.36%, #E24E13 52.83%, #CB3712 96.97%)",

        icon: (
            <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3.2">
                <circle cx="32" cy="32" r="22" />
                <circle cx="32" cy="32" r="14" />
                <circle cx="32" cy="32" r="6" />
            </svg>
        ),
    },
    {
        id: 3,
        title: "Respect in Every Game",
        description:
            "Respect teammates, opponents, coaches, officials and rules; meet victory and defeat with dignity.",
        gradient: "linear-gradient(61.29deg, #3C9045 1.5%, #105A18 48.61%, #1A3B1E 98.5%)",

        icon: (
            <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 32c-4-4-4-11 1-15 4-4 10-3 13 1 3-4 9-5 13-1 5 4 5 11 1 15L32 48 18 32z" />
                <path d="M24 30l6 6M30 24l8 8" />
            </svg>
        ),
    },
    {
        id: 4,
        title: "Stronger Together",
        description:
            "Support one another, communicate clearly and grow together through shared teamwork.",
        gradient: "linear-gradient(55.41deg, #6EBCF8 7.36%, #287EBE 52.83%, #1D4665 96.97%)",

        icon: (
            <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="24" cy="24" r="6" />
                <circle cx="40" cy="24" r="6" />
                <path d="M12 44c0-6 5-10 12-10s12 4 12 10" />
                <path d="M28 44c0-6 5-10 12-10s12 4 12 10" />
            </svg>
        ),
    },
    {
        id: 5,
        title: "Believe in Progress",
        description:
            "Stay focused, embrace challenges and celebrate every milestone along the journey.",
        gradient: "linear-gradient(55.41deg, #6EBCF8 7.36%, #287EBE 52.83%, #1D4665 96.97%)",
        icon: (
            <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="32 10 38 24 53 26 42 36 45 51 32 44 19 51 22 36 11 26 26 24 32 10" />
            </svg>
        ),
    },
];

const slides = [...carouselData, ...carouselData];

const updateArc = (swiper) => {
    if (!swiper || swiper.destroyed) return;

    const wheelRadius = 1150;
    const stepRad = (12 * Math.PI) / 180;
    const baseChord = wheelRadius * Math.sin(stepRad);

    swiper.slides.forEach((slide) => {
        const progress = slide.progress ?? 0;
        const distance = Math.abs(progress);
        const angleRad = progress * stepRad;

        // Maintain uniform visual spacing across curved slides
        const translateX = wheelRadius * Math.sin(angleRad) - progress * baseChord;
        const translateY = Math.pow(distance, 1.85) * 44;
        const rotate = progress * -11;

        const card = slide.querySelector(".curved-card");
        if (card) {
            card.style.setProperty("--arc-x", `${translateX}px`);
            card.style.setProperty("--arc-y", `${translateY}px`);
            card.style.setProperty("--arc-rotate", `${rotate}deg`);
            card.style.setProperty("--arc-scale", "1");
        }
        slide.style.zIndex = String(100 - Math.round(distance * 10));
    });
};

const IdentifyCoachCompeteNurture = () => {
    const [activeIndex, setActiveIndex] = useState(1);
    const progressPct = ((activeIndex % carouselData.length) + 1) / carouselData.length * 100;

    return (
        <section className="curved-carousel-section identify-coach-sec">
            <div className="curved-carousel-container">
                <div className="heading">
                    <h2>Identify. Coach. Compete. Nurture.</h2>
                </div>

                <div className="curved-carousel">
                    <Swiper
                        modules={[Navigation]}
                        initialSlide={1}
                        slidesPerView={4.2}
                        centeredSlides
                        spaceBetween={40}
                        speed={700}
                        loop
                        watchSlidesProgress
                        grabCursor
                        roundLengths={false}
                        navigation={{
                            prevEl: ".curved-prev",
                            nextEl: ".curved-next",
                        }}
                        onProgress={updateArc}
                        onSetTranslate={updateArc}
                        onResize={updateArc}
                        onUpdate={updateArc}
                        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
                        onSetTransition={(swiper, duration) => {
                            swiper.slides.forEach((slide) => {
                                const card = slide.querySelector(".curved-card");
                                if (card) {
                                    card.style.transitionDuration = `${duration}ms`;
                                }
                            });
                        }}
                        onSwiper={(swiper) => {
                            requestAnimationFrame(() => updateArc(swiper));
                        }}
                        breakpoints={{
                            0: {
                                slidesPerView: 1.3,
                                spaceBetween: 40,
                            },
                            540: {
                                slidesPerView: 2.4,
                                spaceBetween: 40,
                            },
                            768: {
                                slidesPerView: 3.4,
                                spaceBetween: 24,
                            },
                            1100: {
                                slidesPerView: 4.2,
                                spaceBetween: 40,
                            },
                            1500: {
                                slidesPerView: 5.7,
                                spaceBetween: 40,
                            },
                        }}
                        className="curved-swiper"
                    >
                        {slides.map((item, idx) => (
                            <SwiperSlide key={`${item.id}-${idx}`}>
                                <article
                                    className="curved-card"
                                    // style={{ background: item.gradient }}
                                    style={{ background: carouselData[idx % 4].gradient }}
                                >
                                    <div className="curved-card-content">
                                        <h3>{item.title}</h3>
                                        <p>{item.description}</p>
                                    </div>

                                    <div className="curved-card-icon" aria-hidden="true">
                                        {item.icon}
                                    </div>
                                </article>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>

                <div className="curved-carousel-controls">
                    <button
                        type="button"
                        className="curved-prev"
                        aria-label="Previous slide"
                    >
                        &#8249;
                    </button>

                    <div className="curved-progress-line">
                        <span style={{ width: `${progressPct}%` }} />
                    </div>

                    <button
                        type="button"
                        className="curved-next"
                        aria-label="Next slide"
                    >
                        &#8250;
                    </button>
                </div>
            </div>
        </section>
    );
};

export default IdentifyCoachCompeteNurture;
