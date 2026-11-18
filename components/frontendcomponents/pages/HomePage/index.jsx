import React, { Suspense } from 'react'

import "@/uploads/styles/home/home.css"
import Hero from './Hero'
import JoyOfBecoming from './JoyOfBecoming'
import WhyDpsSpr from './WhyDpsSpr'
import AarohanPathway from './AarohanPathway'
import PeopleMakeDifference from './PeopleMakeDifference'
import DpsBottomSec from './DpsBottomSec'
import LearningJourney from './LearningJourney'
import BelongingBecomingBeyond from './BelongingBecomingBeyond'

const HomePage = () => {
    return (
        <>
            <Hero />
            <Suspense fallback={null}>
                <JoyOfBecoming />
            </Suspense>
            <Suspense fallback={null}>
                <WhyDpsSpr />
            </Suspense>
            <Suspense fallback={null}>
                <BelongingBecomingBeyond />
            </Suspense>
            <Suspense fallback={null}>
                <LearningJourney />
            </Suspense>
            <AarohanPathway />
            <Suspense fallback={null}>
                <PeopleMakeDifference />
            </Suspense>
            <DpsBottomSec />
        </>
    )
}

export default HomePage
