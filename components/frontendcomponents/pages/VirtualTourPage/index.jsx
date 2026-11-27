import React from 'react'
import CommenHero from '../../molecules/CommenHero'
import Gallery from './Gallery'
import "@/uploads/styles/virtual-tour/virtual-tour.css"

const VirtualTourPage = () => {
    return (
        <>
            <CommenHero
                title="Virtual Tour"
                description="Step inside our campus and explore the spaces where curiosity grows, discoveries begin, and every child’s journey unfolds."
                bgVideo="/assets/video/virtual-our.mp4.mp4"
                videoPoster="/assets/video/postar/virtual-tour-poster.png"
            />

            <Gallery />
        </>
    )
}

export default VirtualTourPage