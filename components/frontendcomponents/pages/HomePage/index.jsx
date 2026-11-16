import React, { Suspense } from 'react'

import "@/uploads/styles/home/home.css"
import Hero from './Hero'
import JoyOfBecoming from './JoyOfBecoming'
import WhyDpsSpr from './WhyDpsSpr'
import AarohanPathway from './AarohanPathway'
import PeopleMakeDifference from './PeopleMakeDifference'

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
            <AarohanPathway />
            <PeopleMakeDifference />
        </>
    )
}

export default HomePage
