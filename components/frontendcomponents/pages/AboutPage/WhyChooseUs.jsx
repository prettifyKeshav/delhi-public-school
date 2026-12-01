
"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const chooseUsCards = [
    {
        id: 1,
        badge: "STUDENT-CENTRED",
        title: "Every Child Is Known",
        desc: "We don't reserve attention for the top of the class. Every child is known, valued, challenged, and supported — nurtured to become the best version of themselves.",
        image: "/assets/images/about/why-choose-us/why-choose-img1.png",
    },
    {
        id: 2,
        badge: "MULTI-SPORT ARENA",
        title: "Excellence in Sports",
        desc: "Our world-class sports facilities including professional courts, football fields, and indoor arenas foster teamwork, resilience, and physical wellbeing. We champion holistic growth.",
        image: "/assets/images/about/why-choose-us/why-choose-img2.png",
    },
    {
        id: 3,
        badge: "STUDENT-CENTRED",
        title: "Future-Ready Learning",
        desc: "Classrooms extend into gardens, labs, stages, and studios. Children build, create, experiment, and perform — because meaningful learning stays long after exams are forgotten.",
        image: "/assets/images/about/why-choose-us/why-choose-img1.png",
    },
    {
        id: 4,
        badge: "MULTI-SPORT ARENA",
        title: "Holistic Development",
        desc: "We believe in nurturing the whole child — academically, socially, emotionally, and physically. Our programs are designed to foster well-rounded individuals.",
        image: "/assets/images/about/why-choose-us/why-choose-img2.png",
    },
    {
        id: 5,
        badge: "STUDENT-CENTRED",
        title: "Nurturing Wellbeing",
        desc: "We prioritize the mental and emotional wellbeing of our students, providing support systems and resources to help them thrive in a balanced and healthy environment.",
        image: "/assets/images/about/why-choose-us/why-choose-img1.png",
    },
    {
        id: 6,
        badge: "MULTI-SPORT ARENA",
        title: "World-Class Infrastructure",
        desc: "Our state-of-the-art facilities provide an inspiring environment for learning, creativity, and innovation. From modern classrooms to advanced laboratories, we ensure students have the best resources.",
        image: "/assets/images/about/why-choose-us/why-choose-img2.png",
    },
];

const WhyChooseUs = () => {
    const [swiperInstance, setSwiperInstance] = useState(null);
    const prevRef = useRef(null);
    const nextRef = useRef(null);
    const paginationRef = useRef(null);

    return (
        <section>
            <div className="why-choose-sec">
                {/* Background decorative curved contour lines */}
                <div className="bg-curves" aria-hidden="true">
                    <svg
                        width="100%"
                        height="100%"
                        viewBox="0 0 1440 600"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        preserveAspectRatio="none"
                    >
                        <path
                            d="M-80 340 C 250 200, 750 160, 1550 190"
                            stroke="#2B6E33"
                            strokeOpacity="0.16"
                            strokeWidth="1.5"
                            strokeDasharray="8 8"
                        />
                        <path
                            d="M-80 440 C 320 270, 850 220, 1550 260"
                            stroke="#2B6E33"
                            strokeOpacity="0.13"
                            strokeWidth="1.5"
                            strokeDasharray="8 8"
                        />
                        <path
                            d="M-80 540 C 400 350, 950 280, 1550 330"
                            stroke="#2B6E33"
                            strokeOpacity="0.1"
                            strokeWidth="1.5"
                            strokeDasharray="8 8"
                        />
                    </svg>
                </div>

                <div className="container">
                    <div className="heading text-center">
                        <h2>Why Choose Us</h2>
                    </div>

                    <div className="swiper-wrapper-parent">
                        <Swiper
                            modules={[Navigation, Pagination]}
                            spaceBetween={30}
                            slidesPerView={2}
                            grabCursor
                            speed={700}
                            onSwiper={setSwiperInstance}
                            pagination={{
                                clickable: true,
                                el: paginationRef.current,
                            }}
                            navigation={{
                                prevEl: prevRef.current,
                                nextEl: nextRef.current,
                            }}
                            onBeforeInit={(swiper) => {
                                swiper.params.pagination.el = paginationRef.current;
                                swiper.params.navigation.prevEl = prevRef.current;
                                swiper.params.navigation.nextEl = nextRef.current;
                            }}
                            breakpoints={{
                                0: {
                                    slidesPerView: 1.15,
                                    spaceBetween: 16,
                                },
                                768: {
                                    slidesPerView: 2,
                                    spaceBetween: 24,
                                },
                                1200: {
                                    slidesPerView: 1.8,
                                    spaceBetween: 30,
                                },
                            }}
                        >
                            {chooseUsCards.map((item) => (
                                <SwiperSlide key={item.id}>
                                    <div className="why-choose-card">
                                        <div className="card-badge">
                                            {item.badge}
                                        </div>

                                        <div className="card-img">
                                            <Image
                                                src={item.image}
                                                alt={item.title}
                                                width={702}
                                                height={414}
                                                priority={item.id <= 2}
                                                sizes="(max-width: 767px) 90vw, (max-width: 1199px) 50vw, 60vw"
                                            />
                                        </div>

                                        <div className="card-overlay" />

                                        <figcaption>
                                            <h3>{item.title}</h3>
                                            <p>{item.desc}</p>
                                        </figcaption>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>

                        {/* Bottom Navigation and Pagination */}
                        <div className="why-choose-nav-wrapper">
                            <button
                                ref={prevRef}
                                type="button"
                                className="why-choose-nav-btn prev"
                                onClick={() => swiperInstance?.slidePrev()}
                                aria-label="Previous slide"
                                disabled={!swiperInstance}
                            >
                                <svg
                                    width="28"
                                    height="28"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    aria-hidden="true"
                                >
                                    <path
                                        d="M15 19L8 12L15 5"
                                        stroke="#2B6E33"
                                        strokeWidth="2.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </button>

                            <div
                                ref={paginationRef}
                                className="why-choose-pagination swiper-pagination"
                            />

                            <button
                                ref={nextRef}
                                type="button"
                                className="why-choose-nav-btn next"
                                onClick={() => swiperInstance?.slideNext()}
                                aria-label="Next slide"
                                disabled={!swiperInstance}
                            >
                                <svg
                                    width="28"
                                    height="28"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    aria-hidden="true"
                                >
                                    <path
                                        d="M9 19L16 12L9 5"
                                        stroke="#2B6E33"
                                        strokeWidth="2.5"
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

export default WhyChooseUs;
