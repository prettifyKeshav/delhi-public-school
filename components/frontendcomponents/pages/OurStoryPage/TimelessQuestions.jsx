import React from 'react';
import Image from 'next/image';

const timelessQuestions = [
    'Will my child be happy?',
    'Will my child develop confidence?',
    'Will my child discover their strengths?',
    'Will they become a good human being?',
    'Will they be prepared for life?',
];

const TimelessQuestions = () => {
    return (
        <section className="timeless-questions-sec">
            <div className="container">
                <div className="timeless-grid">
                    <div className="timeless-left">
                        <h2>
                            Yet many of the <br />
                            questions parents ask <br />
                            to remain timeless.
                        </h2>

                        <div className="timeless-timeline">
                            <div className="timeless-line" aria-hidden="true" />
                            <div className="timeless-items">
                                {timelessQuestions.map((q, idx) => (
                                    <div key={idx} className="timeless-item">
                                        <span className="timeless-dot" aria-hidden="true" />
                                        <p>{q}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="timeless-right">
                        <figure>
                            <Image
                                src="/assets/images/our-story/timeless-mother-child.png"
                                width={460}
                                height={460}
                                alt="Mother and child learning together"
                            />
                        </figure>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TimelessQuestions;
