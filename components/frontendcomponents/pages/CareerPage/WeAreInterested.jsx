import React from 'react'
import CustomButton from '../../atoms/CustomButton'
import Image from 'next/image'
const WeAreInterested = () => {
    return (
        <>
            <section>
                <div className="weare-interested">
                    <div className="container">
                        <div className="flex-box">
                            <figure>
                                <Image src="/assets/images/career/simran.png" width={596} height={386} alt="ico" ></Image>
                            </figure>
                            <figcaption>
                                <h3>We are interested not only in what you have taught, but also in what you believe children should experience when they learn</h3>
                                <CustomButton urlLink="#Current_Openings" text="Apply" className="btn primary-btn" />
                            </figcaption>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default WeAreInterested