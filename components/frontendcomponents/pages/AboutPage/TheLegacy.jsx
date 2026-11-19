"use client";

import React, { useState } from 'react';
import CustomButton from '../../atoms/CustomButton';
import Image from 'next/image';

const statePointers = [
    { id: 'jk', name: 'Jammu & Kashmir', left: '29.3%', top: '9.6%' },
    { id: 'punjab', name: 'Punjab', left: '33.5%', top: '19.6%' },
    { id: 'uttarakhand', name: 'Uttarakhand', left: '40.0%', top: '24.7%' },
    { id: 'delhi', name: 'Delhi', left: '27.6%', top: '27.8%' },
    { id: 'haryana', name: 'Haryana', left: '29.5%', top: '34.0%' },
    { id: 'rajasthan', name: 'Rajasthan', left: '14.8%', top: '35.2%' },
    { id: 'up', name: 'Uttar Pradesh', left: '42.3%', top: '34.9%' },
    { id: 'bihar', name: 'Bihar', left: '60.0%', top: '39.3%' },
    { id: 'gujarat', name: 'Gujarat', left: '12.4%', top: '45.9%' },
    { id: 'mp', name: 'Madhya Pradesh', left: '35.4%', top: '46.3%' },
    { id: 'chhattisgarh', name: 'Chhattisgarh', left: '50.6%', top: '49.5%' },
    { id: 'wb', name: 'West Bengal', left: '67.7%', top: '47.5%' },
    { id: 'odisha', name: 'Odisha', left: '57.1%', top: '56.8%' },
    { id: 'maharashtra', name: 'Maharashtra', left: '23.8%', top: '60.7%' },
    { id: 'nagpur', name: 'Nagpur', left: '39.2%', top: '61.9%' },
    { id: 'telangana', name: 'Telangana', left: '39.2%', top: '72.8%' },
    { id: 'karnataka', name: 'Karnataka', left: '25.2%', top: '77.8%' },
    { id: 'tamilnadu', name: 'Tamil Nadu', left: '38.4%', top: '85.9%' },
    { id: 'kerala', name: 'Kerala', left: '27.0%', top: '88.8%' },
];

const TheLegacy = () => {
    const [activePointer, setActivePointer] = useState('delhi');

    return (
        <section>
            <div className="the-legacy-sec">
                <div className="container">
                    <div className="flex-box">
                        <figure>
                            <Image
                                src="/assets/images/about/map-vector.png"
                                height={548}
                                width={495}
                                alt="DPS Society India Map Network"
                                priority
                            />

                            {statePointers.map((pointer) => (
                                <div
                                    key={pointer.id}
                                    className={`pointer ${pointer.id} ${activePointer === pointer.id ? 'active' : ''}`}
                                    style={{ left: pointer.left, top: pointer.top }}
                                    onMouseEnter={() => setActivePointer(pointer.id)}
                                    onClick={() => setActivePointer(pointer.id)}
                                    title={pointer.name}
                                >
                                    <span className="dot" />
                                    <span className="ring" />
                                    <span className="tooltip">{pointer.name}</span>
                                </div>
                            ))}
                        </figure>

                        <figcaption>
                            <div className="heading">
                                <h2>The Legacy</h2>
                            </div>
                            <p>
                                Founded in 1941 as Church High School, DPS evolved into Naveen Bharat School in 1947 and DPS Mathura Road in 1949. Since then, The DPS Society has grown into a network of 222 schools across India, including DPS R.K. Puram, established in 1972, with a lasting commitment to transforming education and serving society.
                            </p>

                            <div className="counters-box">
                                <div className="counter-item">
                                    <span className="count">75+</span>
                                    <span className="label">Years of DPS<br />Legacy</span>
                                </div>
                                <div className="divider" />
                                <div className="counter-item">
                                    <span className="count">200+</span>
                                    <span className="label">Schools<br />Worldwide</span>
                                </div>
                                <div className="divider" />
                                <div className="counter-item">
                                    <span className="count">100%</span>
                                    <span className="label">Commitment to Every<br />Child</span>
                                </div>
                            </div>

                            <CustomButton text="DPS Society" urlLink="/" className="primary-btn" />
                        </figcaption>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TheLegacy;
