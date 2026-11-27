import React from 'react'
import CommenHero from '../../molecules/CommenHero'
import CreateConsume from './CreateConsume'
import "@/uploads/styles/parent-community/parent-community.css"
import Partnership from './Partnership'
import ConnectionPossibility from './ConnectionPossibility'
import EducationReaches from './EducationReaches'

const ParentCommunityPage = () => {
    return (
        <>
            <CommenHero
                title="Child Safety"
                description="Creating a secure, caring environment where every child feels protected, supported, and free to learn, explore, and grow with confidence."
                bgVideo="/assets/video/parent-community.mp4.mp4"
                videoPoster="/assets/video/postar/parent-community-poster.png"
            />
            <CreateConsume />
            <Partnership />
            <ConnectionPossibility />
            <EducationReaches />
        </>
    )
}

export default ParentCommunityPage