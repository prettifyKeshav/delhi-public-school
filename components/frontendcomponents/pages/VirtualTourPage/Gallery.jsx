"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import { useModalStore } from "@/store/modelStore";
import VideoPop from "@/components/frontendcomponents/organisms/Modal/VideoPop";

const TabNavCard = [
    {
        id: 1,
        dataTab: "all",
        title: "All",
        icon: (
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="7" height="7" rx="1.5" />
                <rect x="14" y="3" width="7" height="7" rx="1.5" />
                <rect x="3" y="14" width="7" height="7" rx="1.5" />
                <rect x="14" y="14" width="7" height="7" rx="1.5" />
            </svg>
        ),
    },
    {
        id: 2,
        dataTab: "learning",
        title: "Learning",
        icon: (
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                <path d="M6 12v5c3 3 9 3 12 0v-5" />
            </svg>
        ),
    },
    {
        id: 3,
        dataTab: "stem",
        title: "STEM",
        icon: (
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="2" />
                <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(45 12 12)" />
                <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-45 12 12)" />
            </svg>
        ),
    },
    {
        id: 4,
        dataTab: "sports",
        title: "Sports",
        icon: (
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9" />
                <path d="M4.5 9.5c3.5 1 6.5 4 7.5 7.5M19.5 14.5c-3.5-1-6.5-4-7.5-7.5" />
            </svg>
        ),
    },
    {
        id: 5,
        dataTab: "arts",
        title: "Arts",
        icon: (
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2a10 10 0 0 0 0 20c1.5 0 2.5-1 2.5-2.2 0-.6-.2-1.1-.6-1.5-.4-.4-.6-.9-.6-1.5 0-1.2 1-2.2 2.2-2.2H18a4 4 0 0 0 4-4c0-4.8-4.5-8.6-10-8.6z" />
                <circle cx="7.5" cy="10.5" r="1" fill="currentColor" />
                <circle cx="10.5" cy="7.5" r="1" fill="currentColor" />
                <circle cx="15.5" cy="7.5" r="1" fill="currentColor" />
            </svg>
        ),
    },
    {
        id: 6,
        dataTab: "foundation",
        title: "Foundation",
        icon: (
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9" />
                <path d="M9 10h.01M15 10h.01M9.5 15a3.5 3.5 0 0 0 5 0" />
            </svg>
        ),
    },
    {
        id: 7,
        dataTab: "wellness",
        title: "Wellness",
        icon: (
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14M5 12h14" />
            </svg>
        ),
    },
    {
        id: 8,
        dataTab: "admin",
        title: "Admin",
        icon: (
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="8" r="4" />
                <path d="M5 20c0-3.5 3.1-6 7-6s7 2.5 7 6" />
            </svg>
        ),
    },
];

const galleryItems = [
    { id: 1, title: "Library", category: "learning", image: "/assets/images/gallery/1.png", videoUrl: "https://www.youtube.com/embed/ScMzIvxBSi4?rel=0" },
    { id: 2, title: "Robotic Lab", category: "stem", image: "/assets/images/gallery/2.png", videoUrl: "https://www.youtube.com/embed/ScMzIvxBSi4?rel=0" },
    { id: 3, title: "Mathematics Lab", category: "stem", image: "/assets/images/gallery/3.png", videoUrl: "https://www.youtube.com/embed/ScMzIvxBSi4?rel=0" },
    { id: 4, title: "Library", category: "learning", image: "/assets/images/gallery/1.png", videoUrl: "https://www.youtube.com/embed/ScMzIvxBSi4?rel=0" },
    { id: 5, title: "Robotic Lab", category: "sports", image: "/assets/images/gallery/2.png", videoUrl: "https://www.youtube.com/embed/ScMzIvxBSi4?rel=0" },
    { id: 6, title: "Mathematics Lab", category: "arts", image: "/assets/images/gallery/3.png", videoUrl: "https://www.youtube.com/embed/ScMzIvxBSi4?rel=0" },
    { id: 7, title: "Library", category: "foundation", image: "/assets/images/gallery/1.png", videoUrl: "https://www.youtube.com/embed/ScMzIvxBSi4?rel=0" },
    { id: 8, title: "Robotic Lab", category: "wellness", image: "/assets/images/gallery/2.png", videoUrl: "https://www.youtube.com/embed/ScMzIvxBSi4?rel=0" },
    { id: 9, title: "Mathematics Lab", category: "admin", image: "/assets/images/gallery/3.png", videoUrl: "https://www.youtube.com/embed/ScMzIvxBSi4?rel=0" },
];

const Gallery = () => {
    const [activeTab, setActiveTab] = useState("all");
    const openVideo = useModalStore((state) => state.openVideo);

    const filteredCards =
        activeTab === "all"
            ? galleryItems
            : galleryItems.filter((item) => item.category === activeTab);

    return (
        <section>
            <div className="gallery-section">
                <div className="container">
                    <div className="tab-nav">
                        <button
                            type="button"
                            className="gallery-tab-prev"
                            aria-label="Previous tabs"
                        >
                            &#8249;
                        </button>

                        <Swiper
                            className="gallery-swiper"
                            modules={[Navigation]}
                            slidesPerView={8}
                            spaceBetween={16}
                            speed={600}
                            navigation={{
                                prevEl: ".gallery-tab-prev",
                                nextEl: ".gallery-tab-next",
                            }}
                            breakpoints={{
                                0: {
                                    slidesPerView: 2,
                                    spaceBetween: 12,
                                },
                                640: {
                                    slidesPerView: 5,
                                    spaceBetween: 14,
                                },
                                992: {
                                    slidesPerView: 6,
                                    spaceBetween: 20,
                                },
                                1200: {
                                    slidesPerView: 8,
                                    spaceBetween: 20,
                                },
                            }}
                        >
                            {TabNavCard.map((tab) => (
                                <SwiperSlide key={tab.id}>
                                    <button
                                        type="button"
                                        className={`tab-item-btn ${activeTab === tab.dataTab ? "active" : ""}`}
                                        onClick={() => setActiveTab(tab.dataTab)}
                                    >
                                        <span className="tab-icon">{tab.icon}</span>
                                        <h4>{tab.title}</h4>
                                    </button>
                                </SwiperSlide>
                            ))}
                        </Swiper>

                        <button
                            type="button"
                            className="gallery-tab-next"
                            aria-label="Next tabs"
                        >
                            &#8250;
                        </button>
                    </div>

                    {filteredCards.length > 0 ? (
                        <div className="grid-box">
                            {filteredCards.map((item) => (
                                <div
                                    key={item.id}
                                    className="gallery-card"
                                    data-video={item.videoUrl}
                                    onClick={openVideo}
                                >
                                    <figure>
                                        <Image
                                            src={item.image}
                                            width={420}
                                            height={280}
                                            alt={item.title}
                                        />
                                        <button
                                            type="button"
                                            className="play-btn"
                                            aria-label={`Play ${item.title} video`}
                                        >
                                            <svg
                                                width="18"
                                                height="18"
                                                viewBox="0 0 24 24"
                                                fill="currentColor"
                                                xmlns="http://www.w3.org/2000/svg"
                                                aria-hidden="true"
                                            >
                                                <path d="M8 5.14v14l11-7-11-7z" />
                                            </svg>
                                        </button>
                                        <figcaption>
                                            <h3>{item.title}</h3>
                                        </figcaption>
                                    </figure>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="not-found">
                            <p className="no-data">No items available</p>
                        </div>
                    )}
                </div>
            </div>
            <VideoPop />
        </section>
    );
};

export default Gallery;
