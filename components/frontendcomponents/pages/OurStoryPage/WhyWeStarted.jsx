import React from 'react';
import Image from 'next/image';

const changingPoints = [
    {
        id: 1,
        text: 'Technology is reshaping daily life.',
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.7.5 1.2 1.3 1.3 2.1h4.4c.1-.8.6-1.6 1.3-2.1A6 6 0 0 0 12 3z" />
            </svg>
        ),
    },
    {
        id: 2,
        text: 'New careers are emerging.',
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="7" width="20" height="14" rx="2" />
                <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
            </svg>
        ),
    },
    {
        id: 3,
        text: 'Information is everywhere.',
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="10" x2="12" y2="17" />
                <circle cx="12" cy="7" r="1" fill="currentColor" />
            </svg>
        ),
    },
    {
        id: 4,
        text: 'The pace of change continues to accelerate.',
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                <polyline points="17 6 23 6 23 12" />
            </svg>
        ),
    },
];

const WhyWeStarted = () => {
    return (
        <section className="why-started-sec">
            <div className="container">
                <div className="heading">
                    <span className="eyebrow">WHY WE STARTED</span>
                    <h2>
                        Education Is Changing. <br />
                        Childhood Is Changing.
                    </h2>
                </div>

                <div className="started-grid">
                    <div className="started-visual">
                        <figure>
                            <Image
                                src="/assets/images/our-story/why-started.png"
                                width={420}
                                height={420}
                                alt="Education Is Changing"
                            />
                        </figure>
                    </div>

                    <div className="started-content">
                        <p className="intro-text">
                            The world our children are growing up in looks very different from the one many of us experienced.
                        </p>

                        <div className="started-list">
                            {changingPoints.map((item) => (
                                <div key={item.id} className="started-item">
                                    <span className="started-icon" aria-hidden="true">
                                        {item.icon}
                                    </span>
                                    <p>{item.text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyWeStarted;
