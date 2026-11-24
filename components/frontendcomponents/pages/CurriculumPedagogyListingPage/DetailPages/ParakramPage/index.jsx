import React from 'react';
import CommenHero from '@/components/frontendcomponents/molecules/CommenHero';
import "@/uploads/styles/curriculum-pedagogy/curriculum-pedagogy.css";

const ParakramPage = () => {
    return (
        <main className="parakram-page">
            <CommenHero
                title="Parakram"
                description="Through sport, children develop physical literacy, discipline, resilience, confidence and respect."
                bgVideo="/assets/video/parakram-banner.mp4"
                videoPoster="/assets/video/postar/parakram-banner-poster.jpg"
            />
        </main>
    );
};

export default ParakramPage;
