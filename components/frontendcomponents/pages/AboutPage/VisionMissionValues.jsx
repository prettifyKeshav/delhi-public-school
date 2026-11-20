

"use client"
import React, { useEffect, useState, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

const VisionMissionValues = () => {
    const [getOpen, isGetOpen] = useState(false)
    const sectionRef = useRef(null)

    useEffect(() => {
        if (!sectionRef.current) return

        const ctx = gsap.context(() => {
            ScrollTrigger.create({
                trigger: sectionRef.current,
                start: "top 75%",
                onEnter: () => isGetOpen(true),
                onLeaveBack: () => isGetOpen(false),
            })
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section ref={sectionRef}>
            <div className="vision-mission-values">
                <div className={`gate-animation ${getOpen ? "gate-open" : ""}`}></div>
                <div className="container">
                    <div className="heading text-center">
                        <h2>Our Radar</h2>
                    </div>

                    <div className="radar-cards-wrapper">
                        {/* Card 1: Vision */}
                        <div className="radar-card vision-card">
                            <div className="card-icon">
                                <img
                                    src="/assets/images/about/vision-icon.svg"
                                    alt="Vision"
                                    width={57}
                                    height={85}
                                />
                            </div>
                            <h3>Vision</h3>
                            <p className="card-desc">
                                To create a learning community that inspires children to grow into thoughtful learners, compassionate human beings, confident leaders, and responsible citizens who contribute positively to the world around them.
                            </p>
                        </div>

                        {/* Card 2: Mission */}
                        <div className="radar-card mission-card">
                            <div className="card-icon">
                                <img
                                    src="/assets/images/about/mission-icon.svg"
                                    alt="Mission"
                                    width={89}
                                    height={89}
                                />
                            </div>
                            <h3>Mission</h3>
                            <p className="card-desc">
                                To provide an engaging, future-focused, and values-driven education that nurtures academic excellence, character, wellbeing, creativity, and a lifelong love for learning.
                            </p>
                        </div>

                        {/* Card 3: Values */}
                        <div className="radar-card values-card">
                            <div className="card-icon">
                                <img
                                    src="/assets/images/about/values-icon.svg"
                                    alt="Values"
                                    width={76}
                                    height={68}
                                />
                            </div>
                            <h3>Values</h3>
                            <div className="values-grid">
                                <div className="value-item">
                                    <span className="tick">
                                        <svg width="13" height="10" viewBox="0 0 13 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M1 5.2L4.6 8.8L11.8 1.2" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </span>
                                    <span>Integrity</span>
                                </div>
                                <div className="value-item">
                                    <span className="tick">
                                        <svg width="13" height="10" viewBox="0 0 13 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M1 5.2L4.6 8.8L11.8 1.2" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </span>
                                    <span>Respect</span>
                                </div>
                                <div className="value-item">
                                    <span className="tick">
                                        <svg width="13" height="10" viewBox="0 0 13 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M1 5.2L4.6 8.8L11.8 1.2" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </span>
                                    <span>Responsibility</span>
                                </div>
                                <div className="value-item">
                                    <span className="tick">
                                        <svg width="13" height="10" viewBox="0 0 13 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M1 5.2L4.6 8.8L11.8 1.2" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </span>
                                    <span>Excellence</span>
                                </div>
                                <div className="value-item">
                                    <span className="tick">
                                        <svg width="13" height="10" viewBox="0 0 13 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M1 5.2L4.6 8.8L11.8 1.2" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </span>
                                    <span>Compassion</span>
                                </div>
                                <div className="value-item">
                                    <span className="tick">
                                        <svg width="13" height="10" viewBox="0 0 13 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M1 5.2L4.6 8.8L11.8 1.2" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </span>
                                    <span>Courage</span>
                                </div>
                                <div className="value-item">
                                    <span className="tick">
                                        <svg width="13" height="10" viewBox="0 0 13 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M1 5.2L4.6 8.8L11.8 1.2" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </span>
                                    <span>Collaboration</span>
                                </div>
                                <div className="value-item">
                                    <span className="tick">
                                        <svg width="13" height="10" viewBox="0 0 13 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M1 5.2L4.6 8.8L11.8 1.2" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </span>
                                    <span>Curiosity</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default VisionMissionValues