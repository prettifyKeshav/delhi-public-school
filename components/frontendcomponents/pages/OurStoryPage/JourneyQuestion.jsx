import React from 'react';
import Image from 'next/image';

const JourneyQuestion = () => {
    return (
        <section className="journey-question-sec">
            <div className="container">
                <div className="question-grid">
                    <div className="question-left">
                        <div className="heading">
                            <h2>
                                A Question that <br />
                                Started Our <br />
                                Journey
                            </h2>
                            <p>
                                Every school begins with a building. <br />
                                Some begin with a curriculum. <br />
                                A few begin with a question.
                            </p>
                        </div>
                    </div>

                    <div className="question-center">
                        <figure>
                            <Image
                                src="/assets/images/our-story/1.png"
                                width={340}
                                height={480}
                                alt="A Question that Started Our Journey"
                            />
                        </figure>
                    </div>

                    <div className="question-right">
                        <span className="quote-mark" aria-hidden="true">&ldquo;</span>
                        <h4>DPS began with a question:</h4>
                        <p className="quote-lead">
                            What kind of education do children truly need to flourish in the world they will inherit?
                        </p>
                        <p className="quote-sub">
                            That question became the foundation of everything that followed.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default JourneyQuestion;
