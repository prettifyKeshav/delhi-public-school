"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const moreBlogsData = [
    {
        id: 1,
        slug: "workshop-basics-for-arts-and-craft",
        date: "28th August, 2026",
        title: "Workshop- Basics for Arts and Craft",
        desc: "An engaging workshop introducing children to the fundamentals of arts and crafts through hands-on activities.",
        image: "/assets/images/blogs/11.jpg",
    },
    {
        id: 2,
        slug: "young-explorers-nature-walk",
        date: "28th August, 2026",
        title: "Young Explorers – Nature Walk",
        desc: "An outdoor learning experience that encourages children to observe plants, insects, and their surroundings.",
        image: "/assets/images/blogs/22.jpg",
    },
    {
        id: 3,
        slug: "introduction-to-yoga-and-mindfulness",
        date: "28th August, 2026",
        title: "Introduction to Yoga and Mindfulness",
        desc: "An introductory session designed to help children explore simple yoga poses, breathing exercises, and mindful",
        image: "/assets/images/blogs/33.jpg",
    },
    {
        id: 4,
        slug: "workshop-basics-for-arts-and-craft",
        date: "28th August, 2026",
        title: "Workshop- Basics for Arts and Craft",
        desc: "An engaging workshop introducing children to the fundamentals of arts and crafts through hands-on activities.",
        image: "/assets/images/blogs/11.jpg",
    },
];

const MoreBlogs = () => {
    const [swiperInstance, setSwiperInstance] = useState(null);
    const [isBeginning, setIsBeginning] = useState(true);
    const [isEnd, setIsEnd] = useState(false);

    const handleSlideChange = (swiper) => {
        setIsBeginning(swiper.isBeginning);
        setIsEnd(swiper.isEnd);
    };

    return (
        <section className="more-blogs">
            <div className="container">
                <div className="heading">
                    <h2>More News</h2>
                </div>

                <div className="more-blogs-slider-wrap">
                    <button
                        type="button"
                        className="more-blogs-nav-btn prev"
                        onClick={() => swiperInstance?.slidePrev()}
                        disabled={isBeginning}
                        aria-label="Previous news"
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
                        spaceBetween={20}
                        speed={600}
                        grabCursor={true}
                        breakpoints={{
                            0: {
                                slidesPerView: 1.15,
                                spaceBetween: 14,
                            },
                            640: {
                                slidesPerView: 2,
                                spaceBetween: 18,
                            },
                            1024: {
                                slidesPerView: 3,
                                spaceBetween: 20,
                            },
                        }}
                        className="more-blogs-swiper"
                    >
                        {moreBlogsData.map((blog) => (
                            <SwiperSlide key={blog.id}>
                                <Link href={`/blogs/${blog.slug}`} className="blog-card">
                                    <figure>
                                        <Image
                                            src={blog.image}
                                            width={420}
                                            height={260}
                                            alt={blog.title}
                                        />
                                    </figure>
                                    <div className="blog-card-body">
                                        <span className="blog-date">{blog.date}</span>
                                        <h3>{blog.title}</h3>
                                        <p>{blog.desc}</p>
                                        <span className="read-more-link">
                                            <span>Read More</span>
                                            <span aria-hidden="true">&#8599;</span>
                                        </span>
                                    </div>
                                </Link>
                            </SwiperSlide>
                        ))}
                    </Swiper>

                    <button
                        type="button"
                        className="more-blogs-nav-btn next"
                        onClick={() => swiperInstance?.slideNext()}
                        disabled={isEnd}
                        aria-label="Next news"
                    >
                        &#8250;
                    </button>
                </div>
            </div>
        </section>
    );
};

export default MoreBlogs;
