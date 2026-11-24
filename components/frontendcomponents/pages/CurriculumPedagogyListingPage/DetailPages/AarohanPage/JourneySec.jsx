import React from 'react';
import Image from 'next/image';

const journeySteps = [
    {
        id: 'sangati',
        name: 'Sangati',
        grade: 'Nursery',
        desc: 'Children build trust, emotional security and joyful relationships through nurturing interactions and play.',
        image: '/assets/images/curriculum-pedagogy/details-pages/aarohan/babu1.png',
        imgWidth: 150,
        imgHeight: 222,
        alt: 'Sangati | Nursery',
        isCutout: true,
    },
    {
        id: 'sneha',
        name: 'Sneha',
        grade: 'LKG',
        desc: 'Children develop empathy, self-expression and growing independence through play, creativity and meaningful relationships.',
        image: '/assets/images/curriculum-pedagogy/details-pages/aarohan/babu2.png',
        imgWidth: 264,
        imgHeight: 264,
        alt: 'Sneha | LKG',
        isCutout: false,
    },
    {
        id: 'utsaah',
        name: 'Utsaah',
        grade: 'UKG',
        desc: 'Children explore, question, collaborate and create, developing confidence and a growing sense of agency.',
        image: '/assets/images/curriculum-pedagogy/details-pages/aarohan/babu3.png',
        imgWidth: 264,
        imgHeight: 264,
        alt: 'Utsaah | UKG',
        isCutout: false,
    },
    {
        id: 'aarambh',
        name: 'Aarambh',
        grade: 'Grades 1–2',
        desc: 'Learners build strong academic foundations, learning habits and the confidence to take increasing ownership of their learning.',
        image: '/assets/images/curriculum-pedagogy/details-pages/aarohan/babu4.png',
        imgWidth: 264,
        imgHeight: 264,
        alt: 'Aarambh | Grades 1–2',
        isCutout: false,
    },
    {
        id: 'pragati',
        name: 'Pragati',
        grade: 'Grades 3–5',
        desc: 'Learners deepen understanding, connect learning to the world and develop responsibility, collaboration and reflective thinking.',
        image: '/assets/images/curriculum-pedagogy/details-pages/aarohan/babu5.png',
        imgWidth: 264,
        imgHeight: 264,
        alt: 'Pragati | Grades 3–5',
        isCutout: false,
    },
    {
        id: 'udaan',
        name: 'Udaan',
        grade: 'Grades 6–8',
        desc: 'Learners explore deeper concepts and possibilities while developing voice, independent perspectives and emerging leadership.',
        image: '/assets/images/curriculum-pedagogy/details-pages/aarohan/babu6.png',
        imgWidth: 264,
        imgHeight: 264,
        alt: 'Udaan | Grades 6–8',
        isCutout: false,
    },
    {
        id: 'sankalp',
        name: 'Sankalp',
        grade: 'Grades 9–10',
        desc: 'Learners develop clarity of purpose, critical thinking and a sense of their place in society, informed academic and personal choices.',
        image: '/assets/images/curriculum-pedagogy/details-pages/aarohan/babu7.png',
        imgWidth: 264,
        imgHeight: 264,
        alt: 'Sankalp | Grades 9–10',
        isCutout: false,
    },
    {
        id: 'sadhana',
        name: 'Sadhana',
        grade: 'Grades 11–12',
        desc: 'Learners take greater ownership of their journey through self-direction, career exploration and readiness to step into the world.',
        image: '/assets/images/curriculum-pedagogy/details-pages/aarohan/babu8.png',
        imgWidth: 264,
        imgHeight: 264,
        alt: 'Sadhana | Grades 11–12',
        isCutout: false,
    },
];

const JourneySec = () => {
    
    const totalSteps = journeySteps.length;
    const totalH = 1000;
    const cx = 150;
    const leftX = 55;
    const rightX = 245;

    const y0 = (0.5 / totalSteps) * totalH;
    let wavePath = `M 220 0 C 220 ${(y0 * 0.4).toFixed(1)}, ${cx} ${(y0 * 0.6).toFixed(1)}, ${cx} ${y0.toFixed(1)}`;

    for (let i = 0; i < totalSteps - 1; i++) {
        const currY = ((i + 0.5) / totalSteps) * totalH;
        const nextY = ((i + 1.5) / totalSteps) * totalH;
        const midY = ((i + 1.0) / totalSteps) * totalH;
        const archX = i % 2 === 0 ? leftX : rightX;
        const dy = (midY - currY) * 0.5;

        wavePath += ` C ${cx} ${(currY + dy).toFixed(1)}, ${archX} ${(midY - dy * 0.2).toFixed(1)}, ${archX} ${midY.toFixed(1)}`;
        wavePath += ` C ${archX} ${(midY + dy * 0.2).toFixed(1)}, ${cx} ${(nextY - dy).toFixed(1)}, ${cx} ${nextY.toFixed(1)}`;
    }

    const yLast = ((totalSteps - 0.5) / totalSteps) * totalH;
    const endX = totalSteps % 2 === 0 ? 220 : 80;
    wavePath += ` C ${cx} ${(yLast + (totalH - yLast) * 0.4).toFixed(1)}, ${endX} ${(yLast + (totalH - yLast) * 0.6).toFixed(1)}, ${endX} ${totalH}`;

    return (
        <section className="aarohan-journey">
            <div className="container">
                <div className="journey-wrapper">
                    {/* Wavy dashed connecting line */}
                    <div className="journey-line-track" aria-hidden="true">
                        <svg
                            viewBox="0 0 300 1000"
                            preserveAspectRatio="none"
                            className="wavy-svg"
                        >
                            <path
                                d={wavePath}
                                fill="none"
                                stroke="#FFFFFF"
                                strokeWidth="2.5"
                                strokeDasharray="6 8"
                                opacity="0.75"
                            />
                        </svg>
                    </div>

                    <div className="journey-list">
                        {journeySteps.map((step, index) => {
                            const isEven = index % 2 === 1;
                            return (
                                <div
                                    key={step.id}
                                    className={`journey-item ${isEven ? 'even' : 'odd'}`}
                                >
                                    {/* Circular Photo */}
                                    <div className="col-side col-media">
                                        <figure className={`circle-avatar ${step.isCutout ? 'avatar-cutout' : ''}`}>
                                            <Image
                                                src={step.image}
                                                width={step.imgWidth}
                                                height={step.imgHeight}
                                                alt={step.alt}
                                            />
                                        </figure>
                                    </div>

                                    {/* Timeline Marker Dot */}
                                    <div className="col-marker" aria-hidden="true">
                                        <span className="timeline-dot" />
                                    </div>

                                    {/* Text Content */}
                                    <div className="col-side col-content">
                                        <figcaption>
                                            <h3>{step.name} | {step.grade}</h3>
                                            <p>{step.desc}</p>
                                        </figcaption>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default JourneySec;
