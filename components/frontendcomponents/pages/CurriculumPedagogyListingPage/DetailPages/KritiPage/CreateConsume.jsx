import React from 'react'
import Image from 'next/image'

const CreateConsume = () => {
    return (
        <>
            <section>
                <div className="create-consume-sec">
                    <div className="container">
                        <div className="flex-box">
                            <figure>
                                <Image src="/assets/images/curriculum-pedagogy/details-pages/kirti/bulb.png" width={411} height={548} alt="ico" ></Image>
                            </figure>

                            <figcaption>
                                <div className="heading">
                                    <h2>Create More Than You Consume</h2>
                                    <p>At DPS, we believe every child carries unique strengths, talents, and possibilities. Our role is to nurture those possibilities and help children grow into confident learners, compassionate human beings, and responsible citizens of the world. </p>
                                </div>
                            </figcaption>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default CreateConsume