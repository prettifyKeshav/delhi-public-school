import React from 'react'
import Image from 'next/image'


const CreateConsume = () => {
    return (
        <>
            <section>
                <div className="create-consume-sec">
                    <div className="container">
                        <div className="heading">
                            <h2>Create more than you consume</h2>
                        </div>

                        <div className="flex-box">
                            <figure>
                                <Image src="/assets/images/about/create-consumers.png" width={392} height={452} alt="ico" ></Image>
                            </figure>
                            <figcaption>
                                <ul>
                                    <li>We want children to leave DPS SPR having made things that matter—ideas, solutions, stories, music, friendships, enterprises, inventions and meaningful contributions to their communities.</li>
                                    <li>Children who don't simply wait for possibilities, but imagine them.</li>
                                    <li>Children who don't simply follow the world, but learn to shape it.</li>
                                    <li>Children who understand that knowledge gains its greatest meaning when it becomes action.</li>
                                    <li>Because the future belongs to those who imagine, build and contribute.</li>
                                </ul>
                            </figcaption>
                        </div>
                    </div>
                </div>
            </section >
        </>
    )
}

export default CreateConsume