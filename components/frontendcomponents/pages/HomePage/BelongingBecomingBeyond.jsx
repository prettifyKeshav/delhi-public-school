"use client";

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CustomButton from '../../atoms/CustomButton';

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

const BelongingBecomingBeyond = () => {
    const sectionRef = useRef(null);
    const col1Ref = useRef(null);
    const col2Ref = useRef(null);
    const col3Ref = useRef(null);

    useEffect(() => {
        if (!sectionRef.current) return;

        const cols = [col1Ref.current, col2Ref.current, col3Ref.current].filter(Boolean);
        if (cols.length === 0) return;

        const ctx = gsap.context(() => {
            const setColState = (index, isActiveIn, isActiveOut) => {
                const el = cols[index];
                if (!el) return;
                if (isActiveIn) {
                    el.classList.add("active-in");
                } else {
                    el.classList.remove("active-in");
                }
                if (isActiveOut) {
                    el.classList.add("active-out");
                } else {
                    el.classList.remove("active-out");
                }
            };

            const updateClasses = (progress, isActive) => {
                // When above the section (not active, at or before 0)
                if (!isActive && progress <= 0) {
                    setColState(0, false, false);
                    setColState(1, false, false);
                    setColState(2, false, false);
                    return;
                }

                // When past the section (unpinned, scrolled beyond)
                if (!isActive && progress >= 1) {
                    setColState(0, true, true);
                    setColState(1, true, true);
                    setColState(2, true, false); // Last col retains active-in without active-out
                    return;
                }

                // Active scrub range [0, 1]
                // Col 0: Belonging enters at 0, exits at 0.33
                const col0In = progress >= 0;
                const col0Out = progress >= 0.33;

                // Col 1: Becoming enters at 0.33, exits at 0.66
                const col1In = progress >= 0.33;
                const col1Out = progress >= 0.66;

                // Col 2: Beyond enters at 0.66, remains active (no active-out)
                const col2In = progress >= 0.66;
                const col2Out = false;

                setColState(0, col0In, col0Out);
                setColState(1, col1In, col1Out);
                setColState(2, col2In, col2Out);
            };

            const st = ScrollTrigger.create({
                trigger: sectionRef.current,
                start: "top top",
                end: "+=300%",
                pin: true,
                scrub: true,
                anticipatePin: 1,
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
            <div className="belonging-becoming-beyond-sec" ref={sectionRef}>
                <div className="col-wrapper">
                    <div className="col col1" ref={col1Ref}>
                        <h3>BELONGING</h3>
                        <Image
                            src="/assets/images/home/belonging-sec/frame1.png"
                            width={586}
                            height={544}
                            alt="Children learning - Belonging"
                            priority
                        />
                        <div className="content-wrapper">
                            <div className="content">
                                <ul>
                                    <li>I am seen.</li>
                                    <li>I am known.</li>
                                    <li>I matter.</li>
                                    <li>I belong.</li>
                                </ul>
                                <CustomButton text="Explore Our Philosophy" urlLink="/" className="primary-btn" />
                            </div>
                        </div>
                    </div>
                    <div className="col col2" ref={col2Ref}>
                        <h3>BECOMING</h3>
                        <Image
                            src="/assets/images/home/belonging-sec/frame2.png"
                            width={287}
                            height={587}
                            alt="Student painting - Becoming"
                        />
                        <div className="content-wrapper">
                            <div className="content">
                                <ul>
                                    <li>I am growing.</li>
                                    <li>I am learning.</li>
                                    <li>I am discovering.</li>
                                    <li>I am becoming.</li>
                                </ul>
                                <CustomButton text="Explore Our Philosophy" urlLink="/" className="primary-btn" />
                            </div>
                        </div>
                    </div>
                    <div className="col col3" ref={col3Ref}>
                        <h3>BEYOND</h3>
                        <Image
                            src="/assets/images/home/belonging-sec/frame3.png"
                            width={342}
                            height={599}
                            alt="Students collaborating - Beyond"
                        />
                        <div className="content-wrapper">
                            <div className="content">
                                <ul>
                                    <li>I am seen.</li>
                                    <li>I am known.</li>
                                    <li>I matter.</li>
                                    <li>I belong.</li>
                                </ul>
                                <CustomButton text="Explore Our Philosophy" urlLink="/" className="primary-btn" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BelongingBecomingBeyond;
