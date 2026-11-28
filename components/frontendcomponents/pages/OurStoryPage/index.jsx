import React from 'react'
import CommenHero from '../../molecules/CommenHero'
import "@/uploads/styles/our-story/our-story.css"
import JourneyQuestion from './JourneyQuestion'
import WhyWeStarted from './WhyWeStarted'
import TimelessQuestions from './TimelessQuestions'
import RealisationSec from './RealisationSec'

const OurStoryPage = () => {
    return (
        <>
            <CommenHero
                title="Our Story"
                description="Inspired by the changing world and the timeless needs of childhood, we set out to imagine a better way to learn."
                bgVideo="/assets/video/our-story.mp4"
                videoPoster="/assets/video/postar/our-story-poster.png"
            />
            <JourneyQuestion />
            <WhyWeStarted />
            <TimelessQuestions />
            <RealisationSec />
        </>
    )
}

export default OurStoryPage
