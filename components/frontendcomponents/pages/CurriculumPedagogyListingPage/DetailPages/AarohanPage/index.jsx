import React from 'react';
import CommenHero from '@/components/frontendcomponents/molecules/CommenHero';
import "@/uploads/styles/curriculum-pedagogy/curriculum-pedagogy.css";
import AarohanSecA from './AarohanSecA';
import AarohanSecC from './AarohanSecC';
import JourneySec from './JourneySec';

const AarohanPage = () => {
    return (
        <main className="aarohan-page">
            <CommenHero
                title="Aarohan"
                description="A thoughtfully designed learning journey that nurtures curiosity, builds confidence and empowers every child to grow into their fullest potential."
                bgVideo="/assets/video/aarohan-banner.mp4"
                videoPoster="/assets/video/postar/aarohan-banner-poster.jpg"
            />
            <AarohanSecA />
            <JourneySec />
            <AarohanSecC />

        </main>
    );
};

export default AarohanPage;
