import React from 'react'
import "@/uploads/styles/about/about.css"

import Hero from './Hero'
import TheLegacy from './TheLegacy'
import OurStory from './OurStory'
import VisionMissionValues from './VisionMissionValues'
import JourneyBecomes from './JourneyBecomes'
import CreateConsume from './CreateConsume'
import WhyChooseUs from './WhyChooseUs'
import SchoolExperienceWeEnvision from './SchoolExperienceWeEnvision'
import OurApproachLearning from './OurApproachLearning'

const AboutUsPage = () => {
    return (
        <>
            <Hero />
            <TheLegacy />
            <OurStory />
            <VisionMissionValues />
            <OurApproachLearning />
            <SchoolExperienceWeEnvision />
            <JourneyBecomes />
            <CreateConsume />
            <WhyChooseUs />
        </>
    )
}

export default AboutUsPage