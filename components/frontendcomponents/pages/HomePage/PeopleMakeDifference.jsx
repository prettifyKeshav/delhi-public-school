import React from 'react'
import Image from 'next/image'

const PeopleMakeDifference = () => {
    return (
        <>
            <section>
                <div className="people-make-difference">
                    <div className="container">
                        <div className="heading">
                            <h2>The people who
                                make the difference.
                            </h2>
                            <p>A teacher does not simply deliver learning. A teacher notices the learner.</p>
                        </div>

                        <figure>
                            <Image src="/assets/images/home/mom-children.png" width={1637} height={1074} alt="" ></Image>
                        </figure>
                    </div>
                </div>
            </section>
        </>
    )
}

export default PeopleMakeDifference