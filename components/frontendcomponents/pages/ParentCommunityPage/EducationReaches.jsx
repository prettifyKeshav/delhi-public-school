import React from 'react'
import Image from 'next/image'

const EducationReaches = () => {
    return (
        <>
            <section>
                <div className="education-reaches">
                    <div className="container">
                        <div className="flex-box">
                            <figcaption>
                                <h2>Because education reaches its fullest potential when a whole community comes together to nurture a child.</h2>
                                <p>At DPS SPR, every relationship is an opportunity to belong, every shared experience is an opportunity to learn, and every act of collaboration helps shape a brighter tomorrow.</p>
                            </figcaption>

                            <figure>
                                <Image src="/assets/images/Parent-community/boy-child.png" width={213} height={460} alt="ico" ></Image>
                            </figure>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default EducationReaches