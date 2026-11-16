"use client";
import React, { useState, useEffect, useRef } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
import CustomButton from "../../atoms/CustomButton";

const WhyDpsSpr = () => {
    const [swiperInstance, setSwiperInstance] = useState(null);
    const prevRef = useRef(null);
    const nextRef = useRef(null);
    const paginationRef = useRef(null);

    const slidesData = [
        {
            id: 1,
            subtitle: "Spaces Designed for",
            title: "Possibility",
            description:
                "A learning environment should invite children to explore. At DPS SPR, the campus becomes part of the everyday experience of learning.",
            video: "/assets/video/home-secC.mp4",
            poster: "/assets/video/poster/home-banner.png",
        },
        {
            id: 2,
            subtitle: "Spaces to",
            title: "Learn",
            description:
                "Places where children build knowledge, investigate ideas, ask questions and develop understanding.",
            video: "/assets/video/home-secC1.mp4",
            poster: "/assets/video/poster/home-banner.png",
        },
        {
            id: 3,
            subtitle: "Spaces Designed for",
            title: "Possibility",
            description:
                "A learning environment should invite children to explore. At DPS SPR, the campus becomes part of the everyday experience of learning.",
            video: "/assets/video/home-secC.mp4",
            poster: "/assets/video/poster/home-banner.png",
        },
        {
            id: 4,
            subtitle: "Spaces to",
            title: "Learn",
            description:
                "Places where children build knowledge, investigate ideas, ask questions and develop understanding.",
            video: "/assets/video/home-secC1.mp4",
            poster: "/assets/video/poster/home-banner.png",
        },
        {
            id: 5,
            subtitle: "Spaces Designed for",
            title: "Possibility",
            description:
                "A learning environment should invite children to explore. At DPS SPR, the campus becomes part of the everyday experience of learning.",
            video: "/assets/video/home-secC.mp4",
            poster: "/assets/video/poster/home-banner.png",
        },
        {
            id: 6,
            subtitle: "Spaces to",
            title: "Learn",
            description:
                "Places where children build knowledge, investigate ideas, ask questions and develop understanding.",
            video: "/assets/video/home-secC1.mp4",
            poster: "/assets/video/poster/home-banner.png",
        },
    ];

    return (
        <section>
            <div className="why-dps-spr-sec">

                <div className="video-wrapper">
                    <Swiper
                        modules={[Navigation, Pagination, Autoplay, EffectFade]}
                        onSwiper={(swiper) => {
                            setSwiperInstance(swiper);
                        }}
                        slidesPerView={1}
                        spaceBetween={0}
                        loop={true}
                        speed={900}
                        effect="fade"
                        fadeEffect={{
                            crossFade: true,
                        }}
                        pagination={{
                            clickable: true,
                            el: paginationRef.current,
                        }}
                        navigation={{
                            prevEl: prevRef.current,
                            nextEl: nextRef.current,
                        }}
                        onBeforeInit={(swiper) => {
                            if (paginationRef.current) {
                                swiper.params.pagination.el = paginationRef.current;
                            }

                            if (prevRef.current && nextRef.current) {
                                swiper.params.navigation.prevEl = prevRef.current;
                                swiper.params.navigation.nextEl = nextRef.current;
                            }
                        }}
                    >
                        {slidesData.map((item) => (
                            <SwiperSlide key={item.id}>
                                <video
                                    key={item.video}
                                    width="320"
                                    height="240"
                                    poster={item.poster}
                                    autoPlay
                                    muted
                                    loop
                                    playsInline
                                >
                                    <source src={item.video} type="video/mp4" />
                                </video>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>

                <div className="why-dps-slider-wrapper">
                    <Swiper
                        modules={[Navigation, Pagination, Autoplay]}
                        onSwiper={(swiper) => {
                            setSwiperInstance(swiper);
                        }}
                        slidesPerView={1}
                        spaceBetween={0}
                        loop={true}
                        speed={900}
                        pagination={{
                            clickable: true,
                            el: paginationRef.current,
                        }}
                        navigation={{
                            prevEl: prevRef.current,
                            nextEl: nextRef.current,
                        }}
                        onBeforeInit={(swiper) => {
                            if (paginationRef.current) {
                                swiper.params.pagination.el = paginationRef.current;
                            }
                            if (prevRef.current && nextRef.current) {
                                swiper.params.navigation.prevEl = prevRef.current;
                                swiper.params.navigation.nextEl = nextRef.current;
                            }
                        }}
                    >
                        {slidesData.map((item, idx) => (
                            <SwiperSlide key={item.id}>
                                <div className="why-dps-slide">
                                    <div className="why-dps-content">
                                        <span className="why-dps-subtitle">{item.subtitle}</span>
                                        <h2 className="why-dps-title">{item.title}</h2>
                                        <p className="why-dps-desc">{item.description}</p>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>

                    <button
                        ref={prevRef}
                        type="button"
                        className="why-dps-nav-btn prev"
                        onClick={() => swiperInstance?.slidePrev()}
                        aria-label="Previous slide"
                    >
                        <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                            <path
                                d="M15 18L9 12L15 6"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </button>

                    <button
                        ref={nextRef}
                        type="button"
                        className="why-dps-nav-btn next"
                        onClick={() => swiperInstance?.slideNext()}
                        aria-label="Next slide"
                    >
                        <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                            <path
                                d="M9 18L15 12L9 6"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </button>

                    <div ref={paginationRef} className="why-dps-pagination swiper-pagination" />

                    <CustomButton urlLink="/" text="Why DPS SPR" className="primary-btn" />
                </div>
            </div>
        </section>
    );
};

export default WhyDpsSpr;
