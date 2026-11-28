import React from 'react';
import Image from 'next/image';

const RealisationSec = () => {
    return (
        <section className="realisation-sec">
            <div className="realisation-grid">
                <div className="realisation-left">
                    <figure>
                        <Image
                            src="/assets/images/our-story/astronaut-boy.png"
                            width={540}
                            height={440}
                            alt="Child building with blocks"
                        />
                    </figure>
                </div>

                <div className="realisation-right">
                    <div className="realisation-content">
                        <p className="lead-text">
                            We realised that the school&apos;s children need tomorrow may not look exactly like the schools we knew yesterday.
                        </p>
                        <h3>
                            That realisation became the starting point of DPS-SPR
                        </h3>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default RealisationSec;
