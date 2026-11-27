import React from 'react'
import Image from 'next/image'

const OurCommitment = () => {
    return (
        <>
            <section>
                <div className="our-commitment">
                    <div className="container">
                        <div className="flex-box">
                            <figcaption>
                                <h3>Our Commitment Before We Open</h3>
                                <p>We understand that asking you to choose a school that has not yet opened is asking for trust, so we intend to earn it before the first day, not after. We invite you to visit the campus as it takes shape, meet the people responsible for safety, and ask to see our policies, certifications and readiness checks. Before April 2027, we will complete staff verification and training, run our first full emergency drills, and share a readiness summary with every enrolled family. If we are not ready, we will tell you.</p>
                            </figcaption>

                            <figure>
                                <Image src="/assets/images/child-safety/12.png" width={376} height={283} alt="ico" ></Image>
                            </figure>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default OurCommitment