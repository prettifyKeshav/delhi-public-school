import React from 'react'
import CommenHero from '../../molecules/CommenHero'
import "@/uploads/styles/career/career.css"
import JoinOurTeam from './JoinOurTeam'
import DpsSpr from './DpsSpr'
import RightFit from './RightFit'
import WeAreInterested from './WeAreInterested'
import CurrentOpenings from './CurrentOpenings'
import JoiningUs from './JoiningUs'

const CareerPage = () => {
    return (
        <>
            <CommenHero
                title="Grow with Us"
                description="Discover opportunities to grow, collaborate and make a meaningful difference in a learning community that inspires young minds and shapes the future."
                bgVideo="/assets/video/career.mp4.mp4"
                videoPoster="/assets/video/postar/career-poster.png"
            />
            <JoinOurTeam />
            <DpsSpr />
            <RightFit />
            <WeAreInterested />
            <CurrentOpenings />
            <JoiningUs />
        </>
    )
}

export default CareerPage