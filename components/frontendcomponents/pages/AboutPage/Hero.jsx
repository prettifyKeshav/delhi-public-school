import React from 'react'
import Image from 'next/image'

const Hero = () => {
    return (
        <>
            <section>
                <div className="about-banner">
                    <div className="container">
                        <div className="flex-box">
                            <figcaption>
                                <h1>
                                    A New School.
                                    <br />
                                    A Distinct Beginning.
                                </h1>
                                <p>A place where children belong, discover their potential, and grow beyond what they know through meaningful learning and experiences.</p>
                            </figcaption>
                            <figure>
                                <div className="bg-yellow"></div>
                                <Image src="/assets/images/about/about-banner.png" width={632} height={492} alt="ico" ></Image>
                            </figure>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Hero