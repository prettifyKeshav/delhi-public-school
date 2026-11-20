"use client";

import React, {
    forwardRef,
    useCallback,
    useRef,
    useState,
    useEffect,
} from "react";
import HTMLFlipBook from "react-pageflip";

const schoolExperienceData = [
    {
        id: 1,
        title: "A School where",
        description: "Children are excited to arrive each morning",
        image: "/assets/images/about/flip-book/page1.jpg",
    },
    {
        id: 2,
        title: "A Place to Discover",
        description: "Every day brings a new opportunity to learn",
        image: "/assets/images/about/flip-book/page2.jpg",
    },
    {
        id: 3,
        title: "Learning Together",
        description: "Growing through friendship, curiosity and teamwork",
        image: "/assets/images/about/flip-book/page3.jpg",
    },
    {
        id: 4,
        title: "Beyond the Classroom",
        description: "Exploring talents, interests and new possibilities",
        image: "/assets/images/about/flip-book/page1.jpg",
    },
    {
        id: 5,
        title: "Confidence to Dream",
        description: "Encouraging every child to believe in themselves",
        image: "/assets/images/about/flip-book/page2.jpg",
    },
    {
        id: 6,
        title: "Values for Life",
        description: "Building kindness, respect and responsibility",
        image: "/assets/images/about/flip-book/page3.jpg",
    },
    {
        id: 7,
        title: "A Future of Possibilities",
        description: "Inspiring young minds to shape a better tomorrow",
        image: "/assets/images/about/flip-book/page1.jpg",
    },
];

// Left-hand page: Text + Building Illustration
const BookPage = forwardRef(function BookPage({ page, index }, ref) {
    return (
        <div className="book-page book-text-page" ref={ref}>
            <div className="book-page-inner">
                <span className="book-page-number">
                    {index + 1}/{schoolExperienceData.length}
                </span>

                <div className="book-page-content">
                    <h3>{page.title}</h3>
                    <p>{page.description}</p>
                </div>

                <div className="book-page-illustration" aria-hidden="true">
                    <img
                        src="/assets/images/about/flip-book/left-dps-vector.png"
                        alt="Delhi Public School Building"
                        draggable="false"
                    />
                </div>

                <div className="page-gutter-shadow left" aria-hidden="true" />
            </div>
        </div>
    );
});

// Right-hand page: Full Bleed Image
const BookImagePage = forwardRef(function BookImagePage({ page }, ref) {
    return (
        <div className="book-page book-image-page" ref={ref}>
            <img
                className="book-page-image"
                src={page.image}
                alt={page.description}
                draggable="false"
                loading="eager"
            />
            <div className="page-gutter-shadow right" aria-hidden="true" />
        </div>
    );
});

const SchoolExperienceWeEnvision = () => {
    const bookRef = useRef(null);
    const [mounted, setMounted] = useState(false);
    const [currentPage, setCurrentPage] = useState(0);

    const totalPages = schoolExperienceData.length;
    const currentSpread = Math.min(
        Math.floor(currentPage / 2) + 1,
        totalPages
    );

    useEffect(() => {
        setMounted(true);
    }, []);

    const handleFlip = useCallback((event) => {
        setCurrentPage(event.data);
    }, []);

    const handlePrevious = useCallback(() => {
        bookRef.current?.pageFlip().flipPrev();
    }, []);

    const handleNext = useCallback(() => {
        bookRef.current?.pageFlip().flipNext();
    }, []);

    // Every page must be a direct child of HTMLFlipBook.
    const bookPages = schoolExperienceData.flatMap((page, index) => [
        <BookPage
            key={`text-${page.id || index}`}
            page={page}
            index={index}
        />,
        <BookImagePage
            key={`image-${page.id || index}`}
            page={page}
        />,
    ]);

    return (
        <section className="school-experience-section">
            <div className="school-experience-sec">
                <div className="container">
                    <div className="heading">
                        <h2>The School Experience We Envision</h2>
                    </div>

                    <div className="bookpage-flip-wrapper">
                        {/* 3D Book Spine Head, Top Page Line & Center Shadow */}
                        <div className="book-spine-head" aria-hidden="true" />
                        <div className="book-top-page-line" aria-hidden="true" />
                        <div className="book-spine-shadow" aria-hidden="true" />

                        <div className="book-stage">
                            {mounted ? (
                                <HTMLFlipBook
                                    ref={bookRef}
                                    className="school-flip-book"
                                    width={442}
                                    height={476}
                                    size="stretch"
                                    minWidth={280}
                                    maxWidth={442}
                                    minHeight={300}
                                    maxHeight={476}
                                    drawShadow
                                    flippingTime={850}
                                    usePortrait={true}
                                    startPage={0}
                                    showCover={false}
                                    mobileScrollSupport={true}
                                    swipeDistance={30}
                                    clickEventForward={true}
                                    useMouseEvents={true}
                                    maxShadowOpacity={0.45}
                                    showPageCorners={true}
                                    disableFlipByClick={false}
                                    autoSize={true}
                                    onFlip={handleFlip}
                                >
                                    {bookPages}
                                </HTMLFlipBook>
                            ) : (
                                /* Initial SSR / Pre-mount Spread matching exact mockup */
                                <div className="book-static-spread">
                                    <BookPage
                                        page={schoolExperienceData[0]}
                                        index={0}
                                    />
                                    <BookImagePage
                                        page={schoolExperienceData[0]}
                                    />
                                </div>
                            )}
                        </div>

                        {/* Navigation & Spread Counter Controls */}
                        <div className="book-controls">
                            <div className="book-navigation">
                                <button
                                    type="button"
                                    className="book-nav-btn prev"
                                    onClick={handlePrevious}
                                    disabled={currentPage === 0}
                                    aria-label="Previous page"
                                >
                                    <svg
                                        width="20"
                                        height="20"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                    >
                                        <path
                                            d="M15 19L8 12L15 5"
                                            stroke="#2B6E33"
                                            strokeWidth="2.5"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </button>

                                <span
                                    className="book-counter"
                                    aria-live="polite"
                                    aria-atomic="true"
                                >
                                    {currentSpread} / {totalPages}
                                </span>

                                <button
                                    type="button"
                                    className="book-nav-btn next"
                                    onClick={handleNext}
                                    disabled={currentPage >= totalPages * 2 - 2}
                                    aria-label="Next page"
                                >
                                    <svg
                                        width="20"
                                        height="20"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                    >
                                        <path
                                            d="M9 19L16 12L9 5"
                                            stroke="#2B6E33"
                                            strokeWidth="2.5"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SchoolExperienceWeEnvision;
