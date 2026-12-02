"use client";

import React, { useEffect, useRef } from 'react';
import CustomButton from '../../atoms/CustomButton';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

const LearningJourney = () => {
    const sectionRef = useRef(null);
    const wrapperRef = useRef(null);
    const card1Ref = useRef(null);
    const card2Ref = useRef(null);
    const card3Ref = useRef(null);
    const card4Ref = useRef(null);

    useEffect(() => {
        if (!sectionRef.current) return;

        const cards = [card1Ref.current, card2Ref.current, card3Ref.current, card4Ref.current].filter(Boolean);
        const wrapper = wrapperRef.current;

        const getHeaderHeight = () => {
            if (typeof document !== "undefined") {
                const header = document.querySelector("header");
                if (header) {
                    return header.offsetHeight;
                }
            }
            return 90;
        };

        const ctx = gsap.context(() => {
            const setCardActive = (index, isActive) => {
                const el = cards[index];
                if (!el) return;
                if (isActive) {
                    el.classList.add("active");
                } else {
                    el.classList.remove("active");
                }
            };

            const setWrapperFlexActive = (isFlexActive) => {
                if (!wrapper) return;
                if (window.innerWidth <= 1024) {
                    wrapper.classList.remove("flex-active");
                    return;
                }
                if (isFlexActive) {
                    wrapper.classList.add("flex-active");
                } else {
                    wrapper.classList.remove("flex-active");
                }
            };

            const updateClasses = (progress, isActive) => {
                // When above the section (not active, at or before 0)
                if (!isActive && progress <= 0) {
                    setCardActive(0, false);
                    setCardActive(1, false);
                    setCardActive(2, false);
                    setCardActive(3, false);
                    setWrapperFlexActive(false);
                    return;
                }

                // When past the section (unpinned, scrolled beyond)
                if (!isActive && progress >= 1) {
                    setCardActive(0, true);
                    setCardActive(1, true);
                    setCardActive(2, true);
                    setCardActive(3, true);
                    setWrapperFlexActive(true);
                    return;
                }

                // Active scrub range [0, 1]
                setCardActive(0, progress >= 0);
                setCardActive(1, progress >= 0.22);
                setCardActive(2, progress >= 0.44);
                setCardActive(3, progress >= 0.66);
                setWrapperFlexActive(progress >= 0.88);
            };

            const st = ScrollTrigger.create({
                trigger: sectionRef.current,
                start: () => `top ${getHeaderHeight()}px`,
                end: "+=2500",
                pin: true,
                scrub: true,
                anticipatePin: 1,
                invalidateOnRefresh: true,
                onEnter: (self) => updateClasses(self.progress, true),
                onUpdate: (self) => updateClasses(self.progress, true),
                onLeave: () => updateClasses(1, false),
                onEnterBack: (self) => updateClasses(self.progress, true),
                onLeaveBack: () => updateClasses(0, false),
            });

            // Initial evaluation for current scroll position
            updateClasses(st.progress, st.isActive);
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section>
            <div className="learning-journey-sec" ref={sectionRef}>
                <div className="container">
                    <div className="heading">
                        <h2>The Learning Journey</h2>
                        <p>Every Child Grows Through a Journey.</p>
                    </div>

                    <div className="flip-card-wrapper" ref={wrapperRef}>
                        <div className="flip-card flip-card1" ref={card1Ref}>
                            <div className="flip-card-inner">
                                <figcaption className="flip-card-front">
                                    <div className="ico">
                                        <img src="/assets/images/home/learning-journey/1.svg" alt="Aarohan" />
                                    </div>
                                    <h3>Aarohan</h3>
                                    <span>I learn.</span>
                                    <p>The journey of rising from a secure, curious child into a confident, purposeful young adult.</p>
                                </figcaption>
                                <figure className="flip-card-back">
                                    <Image src="/assets/images/home/learning-journey/1.jpg" width={279} height={352} alt="Aarohan" />
                                    <CustomButton text="Explore" urlLink="/" className="white-btn" />
                                </figure>
                            </div>
                        </div>

                        <div className="flip-card flip-card2" ref={card2Ref}>
                            <div className="flip-card-inner">
                                <figcaption className="flip-card-front">
                                    <div className="ico">
                                        <img src="/assets/images/home/learning-journey/2.svg" alt="Ekagra" />
                                    </div>
                                    <h3>Ekagra</h3>
                                    <span>I focus.</span>
                                    <p>The power to concentrate and think deeply. Capacity precedes the tool.</p>
                                </figcaption>
                                <figure className="flip-card-back">
                                    <Image src="/assets/images/home/learning-journey/1.jpg" width={279} height={352} alt="Ekagra" />
                                    <CustomButton text="Explore" urlLink="/" className="white-btn" />
                                </figure>
                            </div>
                        </div>

                        <div className="flip-card flip-card3" ref={card3Ref}>
                            <div className="flip-card-inner">
                                <figcaption className="flip-card-front">
                                    <div className="ico">
                                        <img src="/assets/images/home/learning-journey/3.svg" alt="Kriti" />
                                    </div>
                                    <h3>Kriti</h3>
                                    <span>I create.</span>
                                    <p>Making, designing, performing. Create more than you consume.</p>
                                </figcaption>
                                <figure className="flip-card-back">
                                    <Image src="/assets/images/home/learning-journey/1.jpg" width={279} height={352} alt="Kriti" />
                                    <CustomButton text="Explore" urlLink="/" className="white-btn" />
                                </figure>
                            </div>
                        </div>

                        <div className="flip-card flip-card4" ref={card4Ref}>
                            <div className="flip-card-inner">
                                <figcaption className="flip-card-front">
                                    <div className="ico">
                                        <img src="/assets/images/home/learning-journey/4.svg" alt="Parakram" />
                                    </div>
                                    <h3>Parakram</h3>
                                    <span>I act.</span>
                                    <p>Strength in action: sport, resilience, discipline and respect.</p>
                                </figcaption>
                                <figure className="flip-card-back">
                                    <Image src="/assets/images/home/learning-journey/1.jpg" width={279} height={352} alt="Parakram" />
                                    <CustomButton text="Explore" urlLink="/" className="white-btn" />
                                </figure>
                            </div>
                        </div>
                    </div>

                    <CustomButton text="Our Curriculum Pedagogy" urlLink="/" className="primary-btn" />
                </div>
            </div>
        </section>
    );
};

export default LearningJourney;
