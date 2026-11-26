"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCards, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-cards";
import "swiper/css/navigation";

const slidesData = [
    { id: 1, title: "Indoor Swimming", imgSrc: "/assets/images/curriculum-pedagogy/details-pages/parakarm/1.jpg" },
    { id: 2, title: "Basketball", imgSrc: "/assets/images/curriculum-pedagogy/details-pages/parakarm/2.png" },
    { id: 3, title: "Athletics", imgSrc: "/assets/images/curriculum-pedagogy/details-pages/parakarm/1.jpg" },
    { id: 4, title: "Badminton", imgSrc: "/assets/images/curriculum-pedagogy/details-pages/parakarm/2.png" },
    { id: 5, title: "Football", imgSrc: "/assets/images/curriculum-pedagogy/details-pages/parakarm/1.jpg" },
    { id: 6, title: "Table Tennis", imgSrc: "/assets/images/curriculum-pedagogy/details-pages/parakarm/2.png" },
];

const SportingDisciplines = () => {
    return (
        <section>
            <div className="sporting-disciplines">
                <div className="container">
                    <div className="heading">
                        <h2>Our Sporting Disciplines</h2>
                    </div>

                    <div className="disciplines-slider-wrap">
                        <button
                            type="button"
                            className="disciplines-prev"
                            aria-label="Previous discipline"
                        >
                            &#8249;
                        </button>

                        <Swiper
                            effect="cards"
                            modules={[EffectCards, Navigation]}
                            grabCursor={true}
                            loop={true}
                            navigation={{
                                prevEl: ".disciplines-prev",
                                nextEl: ".disciplines-next",
                            }}
                            cardsEffect={{
                                perSlideOffset: 8,
                                perSlideRotate: 4,
                                slideShadows: false,
                            }}
                            className="cards-swiper"
                        >
                            {slidesData.map((slide) => (
                                <SwiperSlide
                                    key={slide.id}
                                    className="cards-swiper-slide"
                                >
                                    <figure>
                                        <img src={slide.imgSrc} alt={slide.title} />
                                    </figure>
                                    <span>{slide.title}</span>
                                </SwiperSlide>
                            ))}
                        </Swiper>

                        <button
                            type="button"
                            className="disciplines-next"
                            aria-label="Next discipline"
                        >
                            &#8250;
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SportingDisciplines;
