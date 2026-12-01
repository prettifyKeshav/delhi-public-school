"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useModalStore } from "@/store/modelStore";
import CustomButton from "../../atoms/CustomButton";

const NAV_ITEMS = [
    { label: "About DPS", href: "/about-us" },
    { label: "Admissions", href: "/admissions" },
    { label: "Facilities", href: "/facilities" },
    { label: "Life @ DPS SPR", href: "/life-at-dps-spr" },
    { label: "Contact Us", href: "/contact-us" },
];

const HamburgerPop = () => {
    const isOpen = useModalStore((state) => state.isHamOpen);
    const closeHam = useModalStore((state) => state.closeHam);
    const [isClosing, setIsClosing] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setIsClosing(false);
        }
    }, [isOpen]);

    const handleClose = () => {
        if (isClosing) return;
        setIsClosing(true);
    };

    const handleAnimationEnd = (e) => {
        if (e.target !== e.currentTarget || !isClosing) return;
        closeHam();
        setIsClosing(false);
    };

    if (!isOpen && !isClosing) {
        return null;
    }

    return (
        <div
            className={`hamburger-pop ${isClosing ? "is-closing" : "is-open"}`}
            onAnimationEnd={handleAnimationEnd}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation Menu"
        >
            <div className="hamburger-pop__left">
                <div className="hamburger-pop__top-bar">
                    <Link href="/" className="hamburger-pop__logo" onClick={handleClose}>
                        <img src="/assets/images/hamburger/hamburger-logo.png" alt="Delhi Public School" />
                    </Link>

                    <a href="tel:+919999386789" className="hamburger-pop__phone">
                        <svg
                            width="25"
                            height="25"
                            viewBox="0 0 16 22"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                        >
                            <rect
                                x="1"
                                y="1"
                                width="14"
                                height="20"
                                rx="2.5"
                                stroke="#1E1E1E"
                                strokeWidth="1.5"
                            />
                            <circle cx="8" cy="17.5" r="1" fill="#1E1E1E" />
                        </svg>
                        <span>+91 99993 86789</span>
                    </a>
                </div>

                <div className="hamburger-pop__illustration">
                    <img
                        src="/assets/images/hamburger/dps-school.png"
                        alt="Delhi Public School Building"
                        className="hamburger-pop__school-img"
                    />
                    <div className="hamburger-pop__road-wrap">
                        <img
                            src="/assets/images/hamburger/bus.png"
                            alt=""
                            aria-hidden="true"
                            className="hamburger-pop__bus hamburger-pop__bus--top"
                        />
                        <img
                            src="/assets/images/hamburger/road.png"
                            alt=""
                            aria-hidden="true"
                            className="hamburger-pop__road-img"
                        />
                        <img
                            src="/assets/images/hamburger/bus.png"
                            alt=""
                            aria-hidden="true"
                            className="hamburger-pop__bus hamburger-pop__bus--bottom"
                        />
                    </div>
                </div>
            </div>

            <div className="hamburger-pop__right">
                <video
                    className="hamburger-pop__video"
                    autoPlay
                    loop
                    muted
                    playsInline
                >
                    <source src="/assets/video/footer-video.mp4" type="video/mp4" />
                </video>
                <div className="hamburger-pop__video-overlay" />

                <button
                    type="button"
                    className="hamburger-pop__close"
                    onClick={handleClose}
                    aria-label="Close navigation menu"
                >
                    <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                    >
                        <path
                            d="M5 5L19 19M19 5L5 19"
                            stroke="#1E1E1E"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                        />
                    </svg>
                </button>

                <div className="hamburger-pop__content">
                    <nav className="hamburger-pop__nav" aria-label="Main Navigation">
                        <ul>
                            {NAV_ITEMS.map((item) => (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        onClick={handleClose}
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div className="hamburger-pop__socials">
                        <a
                            href="https://twitter.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Twitter"
                        >
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z" />
                            </svg>
                        </a>
                        <a
                            href="https://facebook.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Facebook"
                        >
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                            </svg>
                        </a>
                        <a
                            href="https://instagram.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Instagram"
                        >
                            <svg
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                            </svg>
                        </a>
                        <a
                            href="https://linkedin.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn"
                        >
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                            </svg>
                        </a>
                    </div>

                    <CustomButton urlLink="/admission-form" className="btn primary-btn" onClick={handleClose} text="Admission Enquiry" />
                </div>
            </div>
        </div>
    );
};

export default HamburgerPop;
