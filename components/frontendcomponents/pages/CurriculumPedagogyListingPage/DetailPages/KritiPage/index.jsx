import React from 'react';
import CommenHero from '@/components/frontendcomponents/molecules/CommenHero';
import "@/uploads/styles/curriculum-pedagogy/curriculum-pedagogy.css";
import CreateConsume from './CreateConsume';
import SpaceFail from './SpaceFail';
import WhyCreativityMatters from './WhyCreativityMatters';
import OpportunitiesExplore from './OpportunitiesExplore';

const KritiPage = () => {
    return (
        <main className="kriti-page">
            <CommenHero
                title="Kriti"
                description="Some children discover their voice on a stage. Some discover it in a laboratory. Some through a book, a friendship, a challenge, or a simple act of kindness."
                bgVideo="/assets/video/kriti-banner.mp4"
                videoPoster="/assets/video/postar/kriti-banner-poster.jpg"
            />
            <CreateConsume />
            <OpportunitiesExplore />
            <WhyCreativityMatters />
            <SpaceFail />

        </main>
    );
};

export default KritiPage;
