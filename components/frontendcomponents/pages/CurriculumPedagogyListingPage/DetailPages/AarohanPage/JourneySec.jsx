"use client";
import React, { useLayoutEffect, useRef, useState } from 'react';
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

// Evaluates cubic Bezier at t
function evalBezY(y0, y1, y2, y3, t) {
    const u = 1 - t;
    return u * u * u * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3;
}

// Splits a cubic Bezier [p0, p1, p2, p3] at parameter t using de Casteljau
function splitBezier(p0, p1, p2, p3, t) {
    const lerp = (a, b) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    const q0 = lerp(p0, p1);
    const q1 = lerp(p1, p2);
    const q2 = lerp(p2, p3);
    const r0 = lerp(q0, q1);
    const r1 = lerp(q1, q2);
    const s = lerp(r0, r1);
    return {
        first: [p0, q0, r0, s],
        second: [s, r1, q2, p3],
    };
}

function findTForY(p0, p1, p2, p3, targetY) {
    let lo = 0;
    let hi = 1;
    for (let i = 0; i < 24; i++) {
        const mid = (lo + hi) * 0.5;
        if (evalBezY(p0[1], p1[1], p2[1], p3[1], mid) < targetY) {
            lo = mid;
        } else {
            hi = mid;
        }
    }
    return (lo + hi) * 0.5;
}

function buildWavePath(itemYs, trackWidth, wrapperHeight, amp) {
    const cx = trackWidth / 2;
    const leftX = cx - amp;
    const rightX = cx + amp;
    const k = 0.52;
    const n = itemYs.length;
    if (n === 0) return '';

    const crestX = (i) => (i % 2 === 0 ? rightX : leftX);

    // Top lead-in: virtual crest at i = -1 (leftX) -> i = 0 (rightX), clipped at y = 0
    const pitch0 = n > 1 ? itemYs[1] - itemYs[0] : wrapperHeight;
    const yPrev = itemYs[0] - pitch0;
    const topP0 = [leftX, yPrev];
    const topP1 = [leftX, yPrev + k * pitch0];
    const topP2 = [rightX, itemYs[0] - k * pitch0];
    const topP3 = [rightX, itemYs[0]];
    const tTop = findTForY(topP0, topP1, topP2, topP3, 0);
    const topSeg = splitBezier(topP0, topP1, topP2, topP3, tTop).second;

    let d = `M ${topSeg[0][0].toFixed(1)} ${topSeg[0][1].toFixed(1)} C ${topSeg[1][0].toFixed(1)} ${topSeg[1][1].toFixed(1)}, ${topSeg[2][0].toFixed(1)} ${topSeg[2][1].toFixed(1)}, ${topSeg[3][0].toFixed(1)} ${topSeg[3][1].toFixed(1)}`;

    // Middle segments between consecutive item centers
    for (let i = 0; i < n - 1; i++) {
        const xa = crestX(i);
        const xb = crestX(i + 1);
        const ya = itemYs[i];
        const yb = itemYs[i + 1];
        const dy = yb - ya;
        d += ` C ${xa.toFixed(1)} ${(ya + k * dy).toFixed(1)}, ${xb.toFixed(1)} ${(yb - k * dy).toFixed(1)}, ${xb.toFixed(1)} ${yb.toFixed(1)}`;
    }

    // Bottom lead-out: i = n - 1 -> virtual crest i = n, clipped at y = wrapperHeight
    const pitchLast = n > 1 ? itemYs[n - 1] - itemYs[n - 2] : wrapperHeight;
    const yLast = itemYs[n - 1];
    const yNext = yLast + pitchLast;
    const xLast = crestX(n - 1);
    const xNext = crestX(n);
    const botP0 = [xLast, yLast];
    const botP1 = [xLast, yLast + k * pitchLast];
    const botP2 = [xNext, yNext - k * pitchLast];
    const botP3 = [xNext, yNext];
    const tBot = findTForY(botP0, botP1, botP2, botP3, wrapperHeight);
    const botSeg = splitBezier(botP0, botP1, botP2, botP3, tBot).first;

    d += ` C ${botSeg[1][0].toFixed(1)} ${botSeg[1][1].toFixed(1)}, ${botSeg[2][0].toFixed(1)} ${botSeg[2][1].toFixed(1)}, ${botSeg[3][0].toFixed(1)} ${botSeg[3][1].toFixed(1)}`;

    return d;
}

const DEFAULT_PITCH = 272;
const DEFAULT_H = journeySteps.length * DEFAULT_PITCH;
const DEFAULT_YS = journeySteps.map((_, i) => (i + 0.5) * DEFAULT_PITCH);

const JourneySec = () => {
    const wrapperRef = useRef(null);
    const trackRef = useRef(null);
    const itemRefs = useRef([]);

    const [svgState, setSvgState] = useState(() => ({
        width: 190,
        height: DEFAULT_H,
        path: buildWavePath(DEFAULT_YS, 190, DEFAULT_H, 72),
    }));

    useLayoutEffect(() => {
        const wrapper = wrapperRef.current;
        const track = trackRef.current;
        if (!wrapper || !track) return;

        const updateGeometry = () => {
            const trackWidth = track.clientWidth;
            const wrapperHeight = wrapper.clientHeight;
            if (!trackWidth || !wrapperHeight) return;

            const amp = trackWidth <= 150 ? 52 : 72;
            const ys = itemRefs.current.map((el, idx) => {
                if (!el) return ((idx + 0.5) / journeySteps.length) * wrapperHeight;
                return el.offsetTop + el.offsetHeight / 2;
            });

            setSvgState({
                width: trackWidth,
                height: wrapperHeight,
                path: buildWavePath(ys, trackWidth, wrapperHeight, amp),
            });
        };

        updateGeometry();

        const ro = new ResizeObserver(updateGeometry);
        ro.observe(wrapper);
        ro.observe(track);
        itemRefs.current.forEach((el) => {
            if (el) ro.observe(el);
        });

        return () => ro.disconnect();
    }, []);

    return (
        <section className="aarohan-journey">
            <div className="container">
                <div className="journey-wrapper" ref={wrapperRef}>
                    {/* Wavy dashed connecting line */}
                    <div className="journey-line-track" ref={trackRef} aria-hidden="true">
                        <svg
                            viewBox={`0 0 ${svgState.width} ${svgState.height}`}
                            className="wavy-svg"
                        >
                            <path
                                d={svgState.path}
                                fill="none"
                                stroke="#FFFFFF"
                                strokeWidth="2"
                                strokeDasharray="6 7"
                                opacity="0.78"
                            />
                        </svg>
                    </div>

                    <div className="journey-list">
                        {journeySteps.map((step, index) => {
                            const isEven = index % 2 === 1;
                            return (
                                <div
                                    key={step.id}
                                    ref={(el) => {
                                        itemRefs.current[index] = el;
                                    }}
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
