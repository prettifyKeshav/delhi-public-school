import React from 'react'

const Hero = () => {
    return (
        <>
            <section>
                <div className="contact-banner">
                    <div className="flex-box">
                        <figcaption>
                            <h1>Begin Your Journey With Us</h1>
                            <p>We’re always happy to answer your questions, share more about our approach, and help you take the next step towards becoming part of our growing school community.</p>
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
                                <source src="/assets/video/contact-us.mp4" type="video/mp4" />
                            </video>
                        </figure>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Hero