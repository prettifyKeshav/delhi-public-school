"use client";

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Hero = () => {
    const bannerRef = useRef(null);

    // Dimension Groups
    const bottomGroupRef = useRef(null);
    const rightGroupRef = useRef(null);
    const topGroupRef = useRef(null);
    const leftGroupRef = useRef(null);

    // Hands Refs for opening animation
    // Bottom (Aarohan)
    const bottomLeftHandRef = useRef(null);
    const bottomRightHandRef = useRef(null);
    const bottomTextRef = useRef(null);

    // Right (Ekagra)
    const rightTopHandRef = useRef(null);
    const rightBottomHandRef = useRef(null);
    const rightTextRef = useRef(null);

    // Top (Kriti)
    const topLeftHandRef = useRef(null);
    const topRightHandRef = useRef(null);
    const topTextRef = useRef(null);

    // Left (Parakram)
    const leftTopHandRef = useRef(null);
    const leftBottomHandRef = useRef(null);
    const leftTextRef = useRef(null);

    useEffect(() => {
        if (!bannerRef.current) return;

        const ctx = gsap.context(() => {
            const getSpreadX = () => {
                if (typeof window === 'undefined') return 95;
                if (window.innerWidth < 768) return 52;
                if (window.innerWidth < 1200) return 72;
                return 95;
            };

            const getSpreadY = () => {
                if (typeof window === 'undefined') return 95;
                if (window.innerWidth < 768) return 52;
                if (window.innerWidth < 1200) return 72;
                return 95;
            };

            // Set initial state: all hands closed (touching thumbs) and texts hidden
            gsap.set(
                [
                    bottomLeftHandRef.current,
                    bottomRightHandRef.current,
                    topLeftHandRef.current,
                    topRightHandRef.current,
                ],
                { x: 0 }
            );
            gsap.set(
                [
                    rightTopHandRef.current,
                    rightBottomHandRef.current,
                    leftTopHandRef.current,
                    leftBottomHandRef.current,
                ],
                { y: 0 }
            );
            gsap.set(
                [
                    bottomTextRef.current,
                    rightTextRef.current,
                    topTextRef.current,
                    leftTextRef.current,
                ],
                { opacity: 0, scale: 0.7 }
            );

            // Master Animation Timeline
            // Initial 1s pause showing all 4 hands closed together
            const tl = gsap.timeline({
                delay: 1.0,
            });

            // 1. First: Bottom hands open (Aarohan)
            tl.to(
                bottomLeftHandRef.current,
                {
                    x: () => -getSpreadX(),
                    duration: 0.85,
                    ease: "power3.out",
                },
                "bottomOpen"
            )
            .to(
                bottomRightHandRef.current,
                {
                    x: () => getSpreadX(),
                    duration: 0.85,
                    ease: "power3.out",
                },
                "bottomOpen"
            )
            .to(
                bottomTextRef.current,
                {
                    opacity: 1,
                    scale: 1,
                    duration: 0.6,
                    ease: "back.out(1.4)",
                },
                "bottomOpen+=0.15"
            );

            // 2. After 1s gap: Right hands open (Ekagra)
            tl.to(
                rightTopHandRef.current,
                {
                    y: () => -getSpreadY(),
                    duration: 0.85,
                    ease: "power3.out",
                },
                "+=1.0"
            )
            .to(
                rightBottomHandRef.current,
                {
                    y: () => getSpreadY(),
                    duration: 0.85,
                    ease: "power3.out",
                },
                "<"
            )
            .to(
                rightTextRef.current,
                {
                    opacity: 1,
                    scale: 1,
                    duration: 0.6,
                    ease: "back.out(1.4)",
                },
                "<+=0.15"
            );

            // 3. After 1s gap: Top hands open (Kriti)
            tl.to(
                topLeftHandRef.current,
                {
                    x: () => -getSpreadX(),
                    duration: 0.85,
                    ease: "power3.out",
                },
                "+=1.0"
            )
            .to(
                topRightHandRef.current,
                {
                    x: () => getSpreadX(),
                    duration: 0.85,
                    ease: "power3.out",
                },
                "<"
            )
            .to(
                topTextRef.current,
                {
                    opacity: 1,
                    scale: 1,
                    duration: 0.6,
                    ease: "back.out(1.4)",
                },
                "<+=0.15"
            );

            // 4. In the end (after 1s gap): Left hands open (Parakram)
            tl.to(
                leftTopHandRef.current,
                {
                    y: () => -getSpreadY(),
                    duration: 0.85,
                    ease: "power3.out",
                },
                "+=1.0"
            )
            .to(
                leftBottomHandRef.current,
                {
                    y: () => getSpreadY(),
                    duration: 0.85,
                    ease: "power3.out",
                },
                "<"
            )
            .to(
                leftTextRef.current,
                {
                    opacity: 1,
                    scale: 1,
                    duration: 0.6,
                    ease: "back.out(1.4)",
                },
                "<+=0.15"
            );

            // Subtle continuous floating motion once all are open
            // tl.add(() => {
            //     gsap.to(bottomGroupRef.current, {
            //         y: "-=5",
            //         duration: 2.4,
            //         repeat: -1,
            //         yoyo: true,
            //         ease: "sine.inOut",
            //     });
            //     gsap.to(rightGroupRef.current, {
            //         x: "-=5",
            //         duration: 2.6,
            //         repeat: -1,
            //         yoyo: true,
            //         ease: "sine.inOut",
            //     });
            //     gsap.to(topGroupRef.current, {
            //         y: "+=5",
            //         duration: 2.5,
            //         repeat: -1,
            //         yoyo: true,
            //         ease: "sine.inOut",
            //     });
            //     gsap.to(leftGroupRef.current, {
            //         x: "+=5",
            //         duration: 2.7,
            //         repeat: -1,
            //         yoyo: true,
            //         ease: "sine.inOut",
            //     });
            // });

            // Keep positions updated smoothly on window resize
            const handleResize = () => {
                const spreadX = getSpreadX();
                const spreadY = getSpreadY();

                if (tl.progress() > 0.15) {
                    gsap.set(bottomLeftHandRef.current, { x: -spreadX });
                    gsap.set(bottomRightHandRef.current, { x: spreadX });
                }
                if (tl.progress() > 0.4) {
                    gsap.set(rightTopHandRef.current, { y: -spreadY });
                    gsap.set(rightBottomHandRef.current, { y: spreadY });
                }
                if (tl.progress() > 0.65) {
                    gsap.set(topLeftHandRef.current, { x: -spreadX });
                    gsap.set(topRightHandRef.current, { x: spreadX });
                }
                if (tl.progress() > 0.9) {
                    gsap.set(leftTopHandRef.current, { y: -spreadY });
                    gsap.set(leftBottomHandRef.current, { y: spreadY });
                }
            };
            window.addEventListener('resize', handleResize);

            return () => {
                window.removeEventListener('resize', handleResize);
            };
        }, bannerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section className="curriculum-pedagogy-hero-section">
            <div className="curriculum-pedagogy-banner" ref={bannerRef}>
                <div className="heading">
                    <h1>Four Dimensions of Growth</h1>
                </div>

                {/* Top Dimension: Kriti */}
                <div className="dimension-group dimension-top" ref={topGroupRef}>
                    <div className="hand-item" ref={topLeftHandRef}>
                        <img
                            src="/assets/images/curriculum-pedagogy/right-hand.png"
                            alt="Kriti left hand"
                            className="hand-img hand-top-left"
                            draggable="false"
                        />
                    </div>
                    <div className="dimension-name-wrap top-name-wrap">
                        <span className="dimension-name" ref={topTextRef}>
                            Kriti
                        </span>
                    </div>
                    <div className="hand-item" ref={topRightHandRef}>
                        <img
                            src="/assets/images/curriculum-pedagogy/left-hand.png"
                            alt="Kriti right hand"
                            className="hand-img hand-top-right"
                            draggable="false"
                        />
                    </div>
                </div>

                {/* Bottom Dimension: Aarohan */}
                <div className="dimension-group dimension-bottom" ref={bottomGroupRef}>
                    <div className="hand-item" ref={bottomLeftHandRef}>
                        <img
                            src="/assets/images/curriculum-pedagogy/left-hand.png"
                            alt="Aarohan left hand"
                            className="hand-img hand-bottom-left"
                            draggable="false"
                        />
                    </div>
                    <div className="dimension-name-wrap bottom-name-wrap">
                        <span className="dimension-name" ref={bottomTextRef}>
                            Aarohan
                        </span>
                    </div>
                    <div className="hand-item" ref={bottomRightHandRef}>
                        <img
                            src="/assets/images/curriculum-pedagogy/right-hand.png"
                            alt="Aarohan right hand"
                            className="hand-img hand-bottom-right"
                            draggable="false"
                        />
                    </div>
                </div>

                {/* Right Dimension: Ekagra */}
                <div className="dimension-group dimension-right" ref={rightGroupRef}>
                    <div className="hand-item" ref={rightTopHandRef}>
                        <img
                            src="/assets/images/curriculum-pedagogy/right-hand.png"
                            alt="Ekagra top hand"
                            className="hand-img hand-right-top"
                            draggable="false"
                        />
                    </div>
                    <div className="dimension-name-wrap right-name-wrap">
                        <span className="dimension-name" ref={rightTextRef}>
                            Ekagra
                        </span>
                    </div>
                    <div className="hand-item" ref={rightBottomHandRef}>
                        <img
                            src="/assets/images/curriculum-pedagogy/left-hand.png"
                            alt="Ekagra bottom hand"
                            className="hand-img hand-right-bottom"
                            draggable="false"
                        />
                    </div>
                </div>

                {/* Left Dimension: Parakram */}
                <div className="dimension-group dimension-left" ref={leftGroupRef}>
                    <div className="hand-item" ref={leftTopHandRef}>
                        <img
                            src="/assets/images/curriculum-pedagogy/left-hand.png"
                            alt="Parakram top hand"
                            className="hand-img hand-left-top"
                            draggable="false"
                        />
                    </div>
                    <div className="dimension-name-wrap left-name-wrap">
                        <span className="dimension-name" ref={leftTextRef}>
                            Parakram
                        </span>
                    </div>
                    <div className="hand-item" ref={leftBottomHandRef}>
                        <img
                            src="/assets/images/curriculum-pedagogy/right-hand.png"
                            alt="Parakram bottom hand"
                            className="hand-img hand-left-bottom"
                            draggable="false"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
