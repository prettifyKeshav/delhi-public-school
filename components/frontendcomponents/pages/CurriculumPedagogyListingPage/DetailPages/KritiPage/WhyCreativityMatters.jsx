import React from 'react';
import Image from 'next/image';

const WhyCreativityMatters = () => {
    return (
        <section className="creativity-matters-sec">
            <div className="bg-orange" aria-hidden="true">
                <Image
                    src="/assets/images/curriculum-pedagogy/details-pages/kirti/bg-orange.png"
                    width={960}
                    height={720}
                    alt=""
                />
            </div>

            <div className="container">
                <div className="flex-box">
                    <div className="content-col">
                        <div className="heading">
                            <h2>Why Creativity Matters ?</h2>
                        </div>
                        <div className="desc-row">
                            <div className="bulb-icon" aria-hidden="true">
                                <Image
                                    src="/assets/images/curriculum-pedagogy/details-pages/kirti/blub.png"
                                    width={90}
                                    height={95}
                                    alt=""
                                />
                            </div>
                            <p>Because creativity is not simply about making something beautiful. It is about imagining what could be, experimenting with possibilities and having the courage to make something of your own.</p>
                        </div>
                    </div>

                    <div className="visual-col">
                        <div className="sun-icon" aria-hidden="true">
                            <Image
                                src="/assets/images/curriculum-pedagogy/details-pages/kirti/sun.png"
                                width={177}
                                height={177}
                                alt=""
                            />
                        </div>
                        <div className="dot-vector" aria-hidden="true" />
                        <figure className="girl-ladder">
                            <Image
                                src="/assets/images/curriculum-pedagogy/details-pages/kirti/gild-with-stair.png"
                                width={272}
                                height={504}
                                alt="Girl painting on a ladder"
                            />
                        </figure>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyCreativityMatters;
