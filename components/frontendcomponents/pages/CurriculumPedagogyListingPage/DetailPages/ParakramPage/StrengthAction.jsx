import React from 'react'
import Image from 'next/image'
const StrengthAction = () => {
    return (
        <>
            <section>
                <div className="strength-action-sec">
                    <div className="container">
                        <div className="heading">
                            <h2>Strength in Action</h2>
                        </div>
                        <figure>
                            <Image src="/assets/images/curriculum-pedagogy/details-pages/parakarm/hand-stand-boy.png" width={473} height={509} alt="ico" ></Image>
                        </figure>
                        <figcaption>
                            <p>Parakram represents physical resilience. Sport at DPS SPR is not an occasional activity. It is part of the structure of a child's experience. Children learn to move, practise, compete, recover, persevere and work with others.</p>
                        </figcaption>
                    </div>
                </div>
            </section>
        </>
    )
}

export default StrengthAction