'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import CustomButton from '../../atoms/CustomButton';

const openingsData = [
    {
        id: 1,
        experience: 'Experience: 2-5 Years',
        title: 'Primary Teacher',
        subjects: 'English, Hindi, Maths & Science',
        about:
            'We are looking for passionate and reflective educators who believe that every child learns differently and deserves an environment where they feel safe, valued, and encouraged to explore. As a Primary School Teacher at DPS SPR, you will create meaningful learning experiences that build strong foundations, nurture curiosity, and help children grow in confidence and independence.',
        responsibilities: [
            'Plan and deliver engaging, age-appropriate learning experiences that encourage curiosity and independent thinking.',
            'Use experiential, activity-based, and interdisciplinary approaches to make learning meaningful.',
            'Create an inclusive classroom environment where every child feels respected, supported, and encouraged to participate.',
            "Observe children's progress and provide constructive feedback to support their individual learning journeys.",
            'Collaborate with fellow educators to plan lessons, share ideas, and strengthen teaching practices.',
            "Maintain open and constructive communication with parents regarding children's progress and development.",
            'Contribute to curriculum planning, school initiatives, and the wider learning community.',
        ],
        eligibility: [
            "Bachelor's degree in Education or a relevant subject, with B.Ed. preferred or required as applicable to the role.",
            'Relevant teaching experience in a recognised school is preferred.',
            'Strong communication, classroom management, and interpersonal skills.',
            'Familiarity with experiential learning, child-centred pedagogy, and competency-based education.',
            'A willingness to learn, reflect, collaborate, and continuously improve teaching practices.',
        ],
        idealCandidate:
            "You are curious, empathetic, and committed to helping children become confident, independent learners. You value collaboration, welcome new ideas, and see teaching as an opportunity to make a lasting difference in a child's life.",
    },
    {
        id: 2,
        experience: 'Experience: 2-5 Years',
        title: 'Primary Teacher',
        subjects: 'English, Hindi, Maths & Science',
        about:
            'We are looking for passionate and reflective educators who believe that every child learns differently and deserves an environment where they feel safe, valued, and encouraged to explore.',
        responsibilities: [
            'Plan and deliver engaging, age-appropriate learning experiences that encourage curiosity and independent thinking.',
            'Use experiential, activity-based, and interdisciplinary approaches to make learning meaningful.',
            'Create an inclusive classroom environment where every child feels respected, supported, and encouraged to participate.',
        ],
        eligibility: [
            "Bachelor's degree in Education or a relevant subject, with B.Ed. preferred or required as applicable to the role.",
            'Relevant teaching experience in a recognised school is preferred.',
            'Strong communication, classroom management, and interpersonal skills.',
        ],
        idealCandidate:
            "You are curious, empathetic, and committed to helping children become confident, independent learners.",
    },
];

const CurrentOpenings = () => {
    const [activeId, setActiveId] = useState(0);

    const handleToggle = (id) => {
        setActiveId((prev) => (prev === id ? null : id));
    };

    return (
        <section className="current-openings" id='Current_Openings'>
            <div className="container">
                <div className="openings-grid">
                    <div className="heading">
                        <h2>
                            Current <br />
                            Openings
                        </h2>
                    </div>

                    <div className="openings-list">
                        {openingsData.map((job) => {
                            const isOpen = activeId === job.id;
                            return (
                                <div key={job.id} className={`opening-item ${isOpen ? 'open' : ''}`}>
                                    <div
                                        className="opening-header"
                                        onClick={() => handleToggle(job.id)}
                                        role="button"
                                        tabIndex={0}
                                        aria-expanded={isOpen}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === ' ') {
                                                e.preventDefault();
                                                handleToggle(job.id);
                                            }
                                        }}
                                    >
                                        <div className="opening-meta">
                                            <span className="exp-tag">{job.experience}</span>
                                            <h3>{job.title}</h3>
                                            <p className="subjects">{job.subjects}</p>
                                        </div>

                                        <div className="opening-actions">
                                            <div
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    e.preventDefault();
                                                    const target = document.getElementById("Joining_Us");
                                                    if (target) {
                                                        target.scrollIntoView({ behavior: "smooth", block: "start" });
                                                    }
                                                }}
                                            >
                                                <CustomButton urlLink="#Joining_Us" text="Apply Now" className="btn primary-btn" />
                                            </div>

                                            <span className="chevron-icon" aria-hidden="true">
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                    <polyline points="6 9 12 15 18 9" />
                                                </svg>
                                            </span>
                                        </div>
                                    </div>

                                    <div className="opening-collapse">
                                        <div className="opening-collapse-inner">
                                            <div className="opening-body">
                                                <div className="opening-block">
                                                    <h4>About the Role:</h4>
                                                    <p>{job.about}</p>
                                                </div>

                                                <div className="opening-block">
                                                    <h4>Key Responsibilities:</h4>
                                                    <ul>
                                                        {job.responsibilities.map((item, i) => (
                                                            <li key={i}>{item}</li>
                                                        ))}
                                                    </ul>
                                                </div>

                                                <div className="opening-block">
                                                    <h4>Eligibility &amp; Qualifications:</h4>
                                                    <ul>
                                                        {job.eligibility.map((item, i) => (
                                                            <li key={i}>{item}</li>
                                                        ))}
                                                    </ul>
                                                </div>

                                                <div className="opening-block">
                                                    <h4>The Ideal Candidate:</h4>
                                                    <p>{job.idealCandidate}</p>
                                                </div>
                                            </div>
                                        </div>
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

export default CurrentOpenings;
