import React from 'react';
import Image from 'next/image';
import CustomButton from '../../atoms/CustomButton';

const OurStory = () => {
    return (
        <section>
            <div className="our-story-sec">
                <div className="flex-box">
                    <div className="content-col">
                        <div className="heading">
                            <h2>Our Story</h2>
                        </div>
                        <p>
                            DPS SPR brings together the legacy and values associated with the DPS tradition with a contemporary approach to learning and childhood. Located on Southern Peripheral Road, Gurugram, the school is being created for a new generation of learners.
                        </p>

                        <div className="counters-box">
                            <div className="counter-item">
                                <span className="count">360°</span>
                                <span className="label">Holistic Development</span>
                            </div>
                            <div className="divider" />
                            <div className="counter-item">
                                <span className="count">100%</span>
                                <span className="label">Future-Ready Learning</span>
                            </div>
                        </div>

                        <CustomButton text="Our Story" urlLink="/" className="primary-btn" />
                    </div>

                    <div className="image-col">
                        <Image
                            src="/assets/images/about/our-story.png"
                            width={586}
                            height={536}
                            alt="Delhi Public School Southern Peripheral Road Campus Architecture"
                            priority
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default OurStory;
