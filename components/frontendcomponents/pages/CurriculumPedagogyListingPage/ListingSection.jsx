"use client";

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'

import 'swiper/css'
import '@fancyapps/ui/dist/fancybox/fancybox.css'
import { Fancybox } from '@fancyapps/ui'
import listingData from './listingData.json'

const ListingSection = () => {
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    const handleViewGallery = (slides = []) => {
        const galleryItems = slides
            .filter((item) => item.imgSrc?.src)
            .map((item) => ({
                src: item.imgSrc.src,
                caption: item.title || "",
            }));

        if (galleryItems.length > 0) {
            Fancybox.show(galleryItems);
        }
    };

    return (
        <div className="curriculum-listing-container">
            {listingData.map((section) => (
                <section
                    className={`listing-wrapper listing-item-${section.id}`}
                    key={section.id}
                >
                    <div className="flex-box">
                        <div className="slider-box">
                            {isMounted ? (
                                <Swiper
                                    modules={[Autoplay]}
                                    spaceBetween={20}
                                    slidesPerView={1}
                                    loop={true}
                                    autoplay={{
                                        delay: 3500,
                                        disableOnInteraction: false,
                                    }}
                                    speed={700}
                                    grabCursor={true}
                                    className="listing-swiper"
                                >
                                    {section.slides?.map((item, index) => (
                                        <SwiperSlide key={index}>
                                            <div className="slide-content">
                                                <figure>
                                                    <div className="img-box">
                                                        <Image
                                                            src={item.imgSrc?.src || ""}
                                                            alt={item.title}
                                                            width={item.imgSrc?.width || 320}
                                                            height={item.imgSrc?.height || 240}
                                                        />
                                                    </div>
                                                </figure>
                                                <h3>{item.title}</h3>
                                            </div>
                                        </SwiperSlide>
                                    ))}
                                </Swiper>
                            ) : (
                                section.slides?.[0] && (
                                    <div className="slide-content slide-placeholder">
                                        <figure>
                                            <div className="img-box">
                                                <Image
                                                    src={section.slides[0].imgSrc?.src || ""}
                                                    alt={section.slides[0].title}
                                                    width={section.slides[0].imgSrc?.width || 320}
                                                    height={section.slides[0].imgSrc?.height || 240}
                                                />
                                            </div>
                                        </figure>
                                        <h3>{section.slides[0].title}</h3>
                                    </div>
                                )
                            )}
                        </div>
                        <figcaption>
                            <div className="heading">
                                <h2>{section.title}</h2>
                                <p>{section.description}</p>
                                <div className="btn-flex">
                                    {section.buttons?.map((btn, index) => (
                                        <Link
                                            key={index}
                                            href={btn.label === "View Gallery" ? "#" : btn.href}
                                            className={btn.className}
                                            onClick={
                                                btn.label === "View Gallery"
                                                    ? (e) => {
                                                          e.preventDefault();
                                                          handleViewGallery(section.slides);
                                                      }
                                                    : undefined
                                            }
                                        >
                                            <span>{btn.label}</span>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </figcaption>
                    </div>
                    <div className="bottom-title">
                        <h3>{section.bottomTitle}</h3>
                    </div>
                </section>
            ))}
        </div>
    )
}

export default ListingSection
