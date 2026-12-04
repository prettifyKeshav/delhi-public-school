"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "@/uploads/styles/leadership/leadership.css";

import "swiper/css";
import "swiper/css/navigation";

const leadersData = [
    {
        id: 1,
        name: "Col Rishi Yadav, VSM (Retd)",
        role: "Director of Operations",
        image: "/assets/images/leadership/col-rishi-yadav.png",
        bio: "NDA alumnus and 20-year Army veteran who led major logistics establishments, broke a 16-year impasse to complete a major infrastructure project, and earned the Vishisht Seva Medal for distinguished service. He brings this same discipline, vision, and problem-solving rigour to building DPS.",
        linkedin: "https://www.linkedin.com",
    },
    {
        id: 2,
        name: "Madhuri Parti",
        role: "Director of Education",
        image: "/assets/images/leadership/madhuri-parti.png",
        bio: "Education visionary with 20+ years transforming schools like Ryan International and Educomp. Curriculum innovator and author who has empowered thousands of teachers and children, earning national and global honours.",
        linkedin: "https://www.linkedin.com",
    },
    {
        id: 3,
        name: "Sanjhi Yadav",
        role: "Director of Admissions & HR",
        image: "/assets/images/leadership/sanjhi-yadav.png",
        bio: "Sanjhi, a Hindu college alumnus leads Admissions and HR at Delhi Public School, SPR, blending academic depth with creative flair. She holds a postgraduate degree in Environmental Science, a Botany Honours degree, and real teaching experience. An accomplished Kathak dancer, she has performed at the Nehru Centre, Indian High Commission London, TEDx, and Taj Mahotsav. She brings this mix of culture and care to guiding the school's youngest learners. Every child's start at school is warm, structured, and personal under her care.",
        linkedin: "https://www.linkedin.com",
    },
];

const slides = [...leadersData, ...leadersData];

const LeadershipPage = () => {
    const [selectedLeader, setSelectedLeader] = useState(null);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === "Escape") setSelectedLeader(null);
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, []);

    return (
        <section className={`leadership-sec ${selectedLeader ? "popup-active" : ""}`}>
            <div className="heading">
                <h1>Leadership</h1>
            </div>

            <div className="leadership-slider-wrap">
                <button
                    type="button"
                    className="leadership-nav-btn prev"
                    aria-label="Previous leader"
                >
                    &#8249;
                </button>

                <Swiper
                    modules={[Navigation]}
                    slidesPerView={3}
                    centeredSlides={true}
                    loop={true}
                    speed={650}
                    grabCursor={true}
                    navigation={{
                        prevEl: ".leadership-nav-btn.prev",
                        nextEl: ".leadership-nav-btn.next",
                    }}
                    breakpoints={{
                        0: {
                            slidesPerView: 1,
                            spaceBetween: 0,
                        },
                        640: {
                            slidesPerView: 2.2,
                        },
                        992: {
                            slidesPerView: 3,
                        },
                    }}
                    className="leadership-swiper"
                >
                    {slides.map((leader, idx) => (
                        <SwiperSlide key={`${leader.id}-${idx}`} className="leadership-slide">
                            <div className="leader-card">
                                <figure>
                                    <Image
                                        src={leader.image}
                                        width={460}
                                        height={540}
                                        alt={leader.name}
                                    />
                                </figure>
                                <div className="leader-info">
                                    <h3>{leader.name}</h3>
                                    <p>{leader.role}</p>
                                    <button
                                        type="button"
                                        className="btn white-btn"
                                        onClick={() => setSelectedLeader(leader)}
                                    >
                                        <span>Read More</span>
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
                                    </button>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>

                <button
                    type="button"
                    className="leadership-nav-btn next"
                    aria-label="Next leader"
                >
                    &#8250;
                </button>
            </div>

            {/* Information Popup (Right Panel) */}
            <div
                className={`information-popup ${selectedLeader ? "open" : ""}`}
                aria-hidden={!selectedLeader}
            >
                <div className="popup-right">
                    <button
                        type="button"
                        className="popup-close-btn"
                        onClick={() => setSelectedLeader(null)}
                        aria-label="Close popup"
                    >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                    </button>

                    {selectedLeader && (
                        <div className="popup-content">
                            <h2>{selectedLeader.name}</h2>
                            <h4>{selectedLeader.role}</h4>
                            <p>{selectedLeader.bio}</p>

                            <a
                                href={selectedLeader.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="linkedin-link"
                            >
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="#0A66C2" aria-hidden="true">
                                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                                </svg>
                                <span>Linkedin</span>
                            </a>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default LeadershipPage;
