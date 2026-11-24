"use client";

import React, { useState } from "react";
import Image from "next/image";
import Accordion from "@/components/frontendcomponents/molecules/Accordion";

const timelineData = [
    {
        id: 1,
        mainTitle: "Imagine and Explore",
        paragraph:
            "Imagine, explore, make, test, revise and share understanding that a first idea is a beginning, not always the final answer.",
    },
    {
        id: 2,
        mainTitle: "Think Differently",
        paragraph:
            "Encouraging curiosity, questioning assumptions, and discovering unique approaches to solving everyday and complex challenges.",
    },
    {
        id: 3,
        mainTitle: "Learn from Mistakes",
        paragraph:
            "Viewing missteps and setbacks as valuable learning opportunities that build resilience, confidence, and deeper understanding.",
    },
    {
        id: 4,
        mainTitle: "Create with Purpose",
        paragraph:
            "Applying creative energy, thoughtful collaboration, and intention to design ideas and solutions that make a meaningful difference.",
    },
];

const SpaceFail = () => {

    return (
        <section>
            <div className="space-fail">
                <div className="container">
                    <div className="heading">
                        <h2>Space to Fail</h2>
                    </div>

                    <div className="flex-box">
                        <figure>
                            <Image
                                src="/assets/images/curriculum-pedagogy/details-pages/kirti/running-boy.png"
                                width={417}
                                height={391}
                                alt="Space to Fail"
                            />
                        </figure>

                        <figcaption>
                            <Accordion
                                data={timelineData}
                            />
                        </figcaption>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SpaceFail;