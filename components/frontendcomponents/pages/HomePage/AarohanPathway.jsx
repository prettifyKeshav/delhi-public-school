import React from 'react'
import Image from 'next/image'

const AarohanPathway = () => {
    return (
        <>
            <section>
                <div className="aarohan-pathway">
                    <div className="container">
                        <div className="heading">
                            <h2>The Aarohan Pathway</h2>
                        </div>

                        <figure>
                            <Image src="/assets/images/home/aroma-pathway.png" width={538} height={547} alt="ico" ></Image>
                        </figure>
                    </div>
                </div>
            </section>
        </>
    )
}

export default AarohanPathway