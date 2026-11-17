"use client";
import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import CustomButton from "../../atoms/CustomButton";

const PeopleMakeDifference = () => {
    const [swiperInstance, setSwiperInstance] = useState(null);
    const [isBeginning, setIsBeginning] = useState(true);
    const [isEnd, setIsEnd] = useState(false);
    const prevRef = useRef(null);
    const nextRef = useRef(null);

    const cardsData = [
        {
            id: 1,
            title: "Teachers Who Know",
            desc: "Teachers who understand each child’s strengths, needs, interests, and unique way of learning.",
            icon: "/assets/images/home/people-diffrence/1.svg",
        },
        {
            id: 2,
            title: "Teachers Who Notice",
            desc: "Teachers who observe closely, recognise growth, and see the little moments that make a difference.",
            icon: "/assets/images/home/people-diffrence/2.svg",
        },
        {
            id: 3,
            title: "Teachers Who Question",
            desc: "Teachers who encourage curiosity, challenge thinking, and inspire children to look beyond the obvious.",
            icon: "/assets/images/home/people-diffrence/3.svg",
        },
        {
            id: 4,
            title: "Who Give Feedback",
            desc: "Teachers who offer thoughtful guidance that helps every child reflect, improve, & move forward.",
            icon: "/assets/images/home/people-diffrence/4.svg",
        },
        {
            id: 5,
            title: "Teachers Who Inspire",
            desc: "Teachers who ignite a lifelong passion for discovery, resilience, and personal growth in every learner.",
            icon: "/assets/images/home/people-diffrence/1.svg",

        },
        {
            id: 6,
            title: "Teachers Who Listen",
            desc: "Teachers who create a safe space for every voice, nurturing confidence, empathy, and active expression.",
            icon: "/assets/images/home/people-diffrence/2.svg",

        },
    ];

    const handleSlideChange = (swiper) => {
        setIsBeginning(swiper.isBeginning);
        setIsEnd(swiper.isEnd);
    };

    return (
        <section>
            <div className="people-make-difference">
                <div className="container">
                    <div className="heading">
                        <h2>
                            The people who
                            <br />
                            make the difference.
                        </h2>
                        <p>A teacher does not simply deliver learning. A teacher notices the learner.</p>
                    </div>

                    <figure className="people-hero-image">
                        <Image
                            src="/assets/images/home/mom-children.avif"
                            width={1637}
                            height={1074}
                            alt="The people who make the difference"
                            priority
                        />
                    </figure>
                </div>

                <div className="pd-swiper-wrapper">
                    <Swiper
                        modules={[Navigation, Autoplay]}
                        onSwiper={(swiper) => {
                            setSwiperInstance(swiper);
                            setIsBeginning(swiper.isBeginning);
                            setIsEnd(swiper.isEnd);
                        }}
                        onSlideChange={handleSlideChange}
                        slidesPerView={4}
                        spaceBetween={0}
                        speed={600}
                        grabCursor={true}
                        navigation={{
                            prevEl: prevRef.current,
                            nextEl: nextRef.current,
                        }}
                        onBeforeInit={(swiper) => {
                            if (prevRef.current && nextRef.current) {
                                swiper.params.navigation.prevEl = prevRef.current;
                                swiper.params.navigation.nextEl = nextRef.current;
                            }
                        }}
                        breakpoints={{
                            0: {
                                slidesPerView: 1.15,
                            },
                            540: {
                                slidesPerView: 2,
                            },
                            992: {
                                slidesPerView: 3,
                            },
                            1200: {
                                slidesPerView: 4,
                            },
                        }}
                    >
                        {cardsData.map((item) => (
                            <SwiperSlide key={item.id}>
                                <div className="pd-card">
                                    <figure>
                                        <Image
                                            src={item.icon}
                                            width={32}
                                            height={32}
                                            alt={item.title}
                                            priority
                                        />
                                    </figure>
                                    <h3>{item.title}</h3>
                                    <p>{item.desc}</p>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>

                    <button
                        ref={prevRef}
                        type="button"
                        className={`pd-nav-btn prev ${isBeginning ? "disabled" : ""}`}
                        onClick={() => swiperInstance?.slidePrev()}
                        disabled={isBeginning}
                        aria-label="Previous slide"
                    >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path
                                d="M15 18L9 12L15 6"
                                stroke="currentColor"
                                strokeWidth="2.2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </button>

                    <button
                        ref={nextRef}
                        type="button"
                        className={`pd-nav-btn next ${isEnd ? "disabled" : ""}`}
                        onClick={() => swiperInstance?.slideNext()}
                        disabled={isEnd}
                        aria-label="Next slide"
                    >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path
                                d="M9 18L15 12L9 6"
                                stroke="currentColor"
                                strokeWidth="2.2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </button>

                    <CustomButton urlLink="/our-people" text="Meet Our People" className="primary-btn"  />
                </div>
            </div>
        </section>
    );
};

export default PeopleMakeDifference;
