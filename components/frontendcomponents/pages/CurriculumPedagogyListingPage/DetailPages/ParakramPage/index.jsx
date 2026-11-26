import React from 'react';
import CommenHero from '@/components/frontendcomponents/molecules/CommenHero';
import "@/uploads/styles/curriculum-pedagogy/curriculum-pedagogy.css";
import StrengthAction from './StrengthAction';
import SportingDisciplines from './SportingDisciplines';
import IdentifyCoachCompeteNurture from './IdentifyCoachCompeteNurture';

const ParakramPage = () => {
    return (
        <main className="parakram-page">
            <CommenHero
                title="Parakram"
                description="Through sport, children develop physical literacy, discipline, resilience, confidence and respect."
                bgVideo="/assets/video/parakram-banner.mp4"
                videoPoster="/assets/video/postar/parakram-banner-poster.jpg"
            />
            <StrengthAction />
            <SportingDisciplines />
            <IdentifyCoachCompeteNurture />
        </main>
    );
};

export default ParakramPage;