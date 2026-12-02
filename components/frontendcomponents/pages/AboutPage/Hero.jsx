'use client'

import React, { useState, useEffect } from 'react'
import Image from 'next/image'

const Hero = () => {
    const [isActive, setIsActive] = useState(false)
    useEffect(() => {
        const timer = setTimeout(() => {
            setIsActive(true)
        }, 700)
        return () => clearTimeout(timer)
    }, [])

    return (
        <>
            <section>
                <div className="about-banner">
                    <div className="container-fluid">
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
                                <Image
                                    src="/assets/images/about/about-banner.png"
                                    className={isActive ? 'active-up' : ''}
                                    width={632}
                                    height={492}
                                    alt="ico"
                                    priority
                                />
                            </figure>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Hero