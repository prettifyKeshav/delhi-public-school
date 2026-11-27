"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";

const partnershipData = [
    {
        id: "01",
        title: "Open Conversations, Always",
        description:
            "Through regular communication, parent–teacher interactions and school updates, we keep families connected to their child’s learning and development. We believe in listening with empathy, sharing insights openly and working together to find the best way forward for every child.",
    },
    {
        id: "02",
        title: "Coffee Mornings & Meaningful Connections",
        description:
            "Informal gatherings with the Principal, school leaders and fellow parents offer time to pause, connect and exchange ideas. These conversations help us understand one another better and build the friendships and trust that make a school feel like a community.",
    },
    {
        id: "03",
        title: "Parent Learning Journeys",
        description:
            "Parenthood is a journey of continuous discovery. Through workshops and interactive sessions on emotional wellbeing, positive parenting, digital habits, reading at home and growing-up years, we explore practical ways to support children as they learn, change and find their feet.",
    },
    {
        id: "04",
        title: "A Community That Cares",
        description:
            "By creating a supportive and inclusive school community, we bring parents and educators together to create a nurturing environment where every child can flourish.",
    },
];

const Partnership = () => {
    const [swiperInstance, setSwiperInstance] = useState(null);
    const [progressPct, setProgressPct] = useState(30);
    const [isBeginning, setIsBeginning] = useState(true);
    const [isEnd, setIsEnd] = useState(false);

    const syncProgress = (swiper) => {
        if (!swiper || swiper.destroyed) return;
        const p = Math.min(1, Math.max(0, swiper.progress ?? 0));
        setProgressPct(30 + p * 70);
        setIsBeginning(swiper.isBeginning);
        setIsEnd(swiper.isEnd);
    };

    return (
        <section>
            <div className="service-detail-secE">
                <div className="container-fluid">
                    <div className="heading">
                        <div className="colA">
                            <h2>A Partnership That Grows With Your Child</h2>
                        </div>

                        <div className="colB">
                            <p>
                                We see parents as partners in every child’s journey.
                                Through open conversations, shared experiences and
                                meaningful participation, we build relationships that
                                go beyond school updates and parent-teacher meetings.
                                Together, we celebrate milestones, navigate challenges
                                and create the nurturing environment every child needs
                                to flourish.
                            </p>
                        </div>
                    </div>
                </div>

                <Swiper
                    className="our-approach-swiper2"
                    modules={[Navigation]}
                    onSwiper={(swiper) => {
                        setSwiperInstance(swiper);
                        syncProgress(swiper);
                    }}
                    onSlideChange={syncProgress}
                    onProgress={syncProgress}
                    onResize={syncProgress}
                    loop={false}
                    speed={700}
                    spaceBetween={0}
                    slidesPerView={1.1}
                    breakpoints={{
                        0: {
                            slidesPerView: 1.1,
                        },
                        675: {
                            slidesPerView: 2,
                        },
                        991: {
                            slidesPerView: 3,
                        },
                    }}
                >
                    {partnershipData.map((item) => (
                        <SwiperSlide key={item.id}>
                            <div className="partnership-slide-card">
                                <span>{item.id}</span>
                                <h3>{item.title}</h3>
                                <p>{item.description}</p>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>

                <div className="partnership-controls">
                    <button
                        type="button"
                        className="partnership-nav-btn prev"
                        onClick={() => swiperInstance?.slidePrev()}
                        disabled={isBeginning}
                        aria-label="Previous slide"
                    >
                        &#8249;
                    </button>

                    <div className="partnership-progress-line">
                        <span style={{ width: `${progressPct}%` }} />
                    </div>

                    <button
                        type="button"
                        className="partnership-nav-btn next"
                        onClick={() => swiperInstance?.slideNext()}
                        disabled={isEnd}
                        aria-label="Next slide"
                    >
                        &#8250;
                    </button>
                </div>

                <div className="container-fluid">
                    <div className="partnership-cta-box">
                        <p>
                            Because the strongest foundations are built when home and school grow together.
                        </p>
                        <Link href="/contact-us" className="btn white-btn cta-pill-btn">
                            <span>GET IN TOUCH</span>
                            <svg
                                width="23"
                                height="23"
                                viewBox="0 0 20 20"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                className="arrow-icon"
                                aria-hidden="true"
                            >
                                <path
                                    d="M14.75 12.95C14.75 13.1158 14.6842 13.2747 14.5669 13.3919C14.4497 13.5092 14.2908 13.575 14.125 13.575C13.9592 13.575 13.8003 13.5092 13.6831 13.3919C13.5658 13.2747 13.5 13.1158 13.5 12.95V7.38333L6.31667 14.5667C6.25945 14.6281 6.19045 14.6773 6.11378 14.7115C6.03712 14.7456 5.95436 14.764 5.87044 14.7655C5.78652 14.767 5.70316 14.7515 5.62534 14.7201C5.54751 14.6887 5.47682 14.6419 5.41747 14.5825C5.35812 14.5232 5.31133 14.4525 5.2799 14.3747C5.24846 14.2968 5.23303 14.2135 5.23451 14.1296C5.23599 14.0456 5.25436 13.9629 5.28852 13.8862C5.32268 13.8096 5.37193 13.7406 5.43333 13.6833L12.6167 6.5H7.05C6.88424 6.5 6.72527 6.43415 6.60806 6.31694C6.49085 6.19973 6.425 6.04076 6.425 5.875C6.425 5.70924 6.49085 5.55027 6.60806 5.43306C6.72527 5.31585 6.88424 5.25 7.05 5.25H14.125C14.208 5.25148 14.2899 5.26844 14.3667 5.3C14.4794 5.34842 14.5756 5.42853 14.6437 5.53061C14.7117 5.63268 14.7487 5.75233 14.75 5.875V12.95Z"
                                    fill="white"
                                />
                            </svg>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Partnership;
