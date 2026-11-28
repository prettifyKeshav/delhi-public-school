import React from 'react'
import Image from 'next/image'

const GrowingTogether = () => {
    return (
        <>
            <section>
                <div className="growing-together-sec">
                    <div className="container">
                        <div className="flex-box">
                            <figure>
                                <Image src="/assets/images/Parent-community/secA.png" width={470} height={478} alt="ico" ></Image>
                            </figure>

                            <figcaption>
                                <div className="heading">
                                    <h2>Growing Together. Belonging Together.</h2>
                                    <p>At DPS SPR, we believe that a child flourishes when the important people in their life walk together. Education becomes richer when home and school share a bond of trust, when families bring their experiences into learning, and when the wider community opens doors to new ideas and possibilities. We create meaningful opportunities to connect, collaborate and celebrate, building a community where every child feels supported, valued and inspired to grow.</p>
                                </div>
                            </figcaption>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default GrowingTogether