import React from 'react'
import CommenHero from '../../molecules/CommenHero'
import ChildSafetyCategory from './ChildSafetyCategory'
import "@/uploads/styles/child-safety/child-safety.css"
import OurCommitment from './OurCommitment'

const ChildSafetyPage = () => {
    return (
        <>
            <CommenHero
                title="Child Safety"
                description="Creating a secure, caring environment where every child feels protected, supported, and free to learn, explore, and grow with confidence."
                bgVideo="/assets/video/child-safety-banner.mp4.mp4"
                videoPoster="/assets/video/postar/child-safety-poster.png"
            />
            <ChildSafetyCategory />
            <OurCommitment />
        </>
    )
}

export default ChildSafetyPage