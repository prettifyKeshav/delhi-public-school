"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CustomButton from "../../atoms/CustomButton";

gsap.registerPlugin(ScrollTrigger);

const APPROACH_ITEMS = [
    {
        heading: "Know",
        number: "01",
        desc: "Build strong foundations of knowledge.",
        image: "/assets/images/about/learning-approach/know-img.jpg",
    },
    {
        heading: "Think",
        number: "02",
        desc: "Question, reason, connect and make sense of ideas.",
        image: "/assets/images/about/learning-approach/think-img.jpg",
    },
    {
        heading: "Create",
        number: "03",
        desc: "Turn imagination and understanding into something of their own.",
        image: "/assets/images/about/learning-approach/create-img.jpg",
    },
    {
        heading: "Connect",
        number: "04",
        desc: "Learn through relationships, collaboration and real-world experiences.",
        image: "/assets/images/about/learning-approach/know-img.jpg",
    },
    {
        heading: "Contribute",
        number: "05",
        desc: "Use what they know and can do with purpose.",
        image: "/assets/images/about/learning-approach/contribute-img.jpg",
    },
];

const PIECE_STEP_MAP = {
    10: 0, 15: 0,
    14: 1, 16: 1, 18: 1,
    11: 2, 12: 2, 13: 2, 17: 2,
    20: 3, 22: 3, 24: 3,
    19: 4, 26: 4,
    21: 5, 23: 5, 25: 5, 27: 5,
};

const OurApproachLearning = () => {
    const sectionRef = useRef(null);
    const [activeStep, setActiveStep] = useState(-1);

    useEffect(() => {
        const el = sectionRef.current;
        if (!el) return;

        const ctx = gsap.context(() => {
            ScrollTrigger.create({
                trigger: el,
                start: () => {
                    const header = document.querySelector("header");
                    const headerHeight = header ? header.offsetHeight : 0;
                    return `top ${headerHeight}px`;
                },
                end: "+=3500",
                pin: true,
                scrub: true,
                invalidateOnRefresh: true,
                onUpdate: (self) => {
                    const p = self.progress;
                    if (p < 0.08) {
                        setActiveStep(-1);
                    } else {
                        const normalized = (p - 0.08) / 0.92;
                        const step = Math.min(
                            APPROACH_ITEMS.length,
                            Math.floor(normalized * (APPROACH_ITEMS.length + 1))
                        );
                        setActiveStep(step);
                    }
                },
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <div className="approach-learning-sec" ref={sectionRef}>
            <div className="container">
                <div className={`heading ${activeStep >= 0 ? "heading-out" : ""}`}>
                    <h2>Our Approach to Learning</h2>
                    <p>Learn Deeply. Think Independently. Create Boldly.</p>
                </div>

                <div className="big-heading">
                    <div className="relative-wrapper">
                        {APPROACH_ITEMS.map((item, i) => {
                            const isIn = activeStep >= i;
                            const isOut = activeStep > i && i < APPROACH_ITEMS.length - 1;
                            return (
                                <h3
                                    key={item.heading}
                                    className={`${isIn ? "active-in" : ""} ${isOut ? "active-out" : ""}`.trim()}
                                >
                                    {item.heading}
                                </h3>
                            );
                        })}
                    </div>
                </div>

                <div className="col-wrapper">

                    <div className="cube-wrapper">
                        <figure className="piece piece-1">
                            <Image
                                width={78}
                                height={88}
                                src="/assets/images/about/learning-approach/cube-piece.png"
                                alt="Cube Piece"
                            />
                        </figure>
                        <figure className="piece piece-2">
                            <Image
                                width={78}
                                height={88}
                                src="/assets/images/about/learning-approach/cube-piece.png"
                                alt="Cube Piece"
                            />
                        </figure>
                        <figure className="piece piece-3">
                            <Image
                                width={78}
                                height={88}
                                src="/assets/images/about/learning-approach/cube-piece.png"
                                alt="Cube Piece"
                            />
                        </figure>
                        <figure className="piece piece-4">
                            <Image
                                width={78}
                                height={88}
                                src="/assets/images/about/learning-approach/cube-piece.png"
                                alt="Cube Piece"
                            />
                        </figure>
                        <figure className="piece piece-5">
                            <Image
                                width={78}
                                height={88}
                                src="/assets/images/about/learning-approach/cube-piece.png"
                                alt="Cube Piece"
                            />
                        </figure>
                        <figure className="piece piece-6">
                            <Image
                                width={78}
                                height={88}
                                src="/assets/images/about/learning-approach/cube-piece.png"
                                alt="Cube Piece"
                            />
                        </figure>
                        <figure className="piece piece-7">
                            <Image
                                width={78}
                                height={88}
                                src="/assets/images/about/learning-approach/cube-piece.png"
                                alt="Cube Piece"
                            />
                        </figure>
                        <figure className="piece piece-8">
                            <Image
                                width={78}
                                height={88}
                                src="/assets/images/about/learning-approach/cube-piece.png"
                                alt="Cube Piece"
                            />
                        </figure>
                        <figure className="piece piece-9">
                            <Image
                                width={78}
                                height={88}
                                src="/assets/images/about/learning-approach/cube-piece.png"
                                alt="Cube Piece"
                            />
                        </figure>

                        {[10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27].map((num, idx) => {
                            const duration = (2.15 + ((idx * 7) % 10) * 0.1).toFixed(2);
                            return (
                                <figure
                                    key={num}
                                    className={`piece piece-${num} ${activeStep >= PIECE_STEP_MAP[num] ? "is-visible" : ""}`.trim()}
                                    style={{ transitionDuration: `${duration}s` }}
                                >
                                    <Image
                                        width={78}
                                        height={88}
                                        src="/assets/images/about/learning-approach/cube-piece.png"
                                        alt="Cube Piece"
                                    />
                                </figure>
                            );
                        })}
                    </div>

                    {APPROACH_ITEMS.map((item, i) => {
                        const isIn = activeStep >= i;
                        const isOut = activeStep > i && i < APPROACH_ITEMS.length - 1;
                        return (
                            <div
                                key={item.number}
                                className={`flex-box ${isIn ? "active-in" : ""} ${isOut ? "active-out" : ""}`.trim()}
                            >
                                <figure>
                                    <Image
                                        width={328}
                                        height={328}
                                        src={item.image}
                                        alt={item.heading}
                                    />
                                </figure>

                                <figcaption>
                                    <h4>{item.number}</h4>
                                    <p>{item.desc}</p>
                                    <CustomButton
                                        urlLink="/admission-form"
                                        text="Admission Enquiry"
                                        className="primary-btn"
                                    />
                                </figcaption>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default OurApproachLearning;
