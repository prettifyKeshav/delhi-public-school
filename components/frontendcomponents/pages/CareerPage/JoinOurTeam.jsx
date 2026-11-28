import React from 'react'
import Image from 'next/image'

const JoinOurTeam = () => {
    return (
        <>
            <section>
                <div className="join-our-team">
                    <div className="container">
                        <div className="flex-box">
                            <figure>
                                <Image src="/assets/images/career/team.png" width={425} height={427} alt="ico" ></Image>
                            </figure>

                            <figcaption>
                                <div className="heading">
                                    <h2>Join Our Team</h2>
                                    <p>Help Shape the Future of Education at Delhi Public School, SPR. Great schools are built by people who believe in the difference education can make. At Delhi Public School, SPR, Gurugram, we are building more than a school. We are creating a learning community where curiosity is encouraged, ideas are explored, creativity is nurtured and every child is given the opportunity to grow.</p>
                                    <p>We are looking for passionate educators, thoughtful leaders and dedicated professionals who believe that teaching is both a responsibility and an opportunity to make a lasting difference.</p>
                                    <p>If you believe that children deserve to be challenged, supported, inspired and understood, we would love to hear from you. Bring your experience. Share your ideas. Grow with us.</p>
                                </div>
                            </figcaption>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default JoinOurTeam