import React from 'react'
import CustomButton from '@/components/frontendcomponents/atoms/CustomButton'

const Hero = () => {
    return (
        <>
            <section>
                <div className="home-banner">
                    <div className="flex-box">
                        <figcaption>
                            <h2>संस्कारैः सह नवदृष्टिः</h2>
                            <h1>
                                A legacy of excellence.
                                A vision for the future.
                            </h1>
                            <div className="btn-flex">
                                <CustomButton urlLink="/asdf" text="Explore DPS SPR" className="primary-btn" />
                                <CustomButton urlLink="/asdf" text="Admissions 2027–28" className="primary-border" />
                            </div>
                        </figcaption>
                        <figure>
                            <video
                                width="320"
                                height="240"
                                poster="/assets/video/poster/home-banner.png"
                                autoPlay
                                muted
                                loop
                                playsInline
                            >
                                <source src="/assets/video/home-banner.mp4" type="video/mp4" />
                            </video>
                        </figure>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Hero