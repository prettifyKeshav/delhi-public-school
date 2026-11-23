import React from 'react';
import CommenHero from '@/components/frontendcomponents/molecules/CommenHero';

const EkagraPage = () => {
    return (
        <main className="ekagra-page">
            <CommenHero
                title="Ekagra"
                description="Ekagra means one-pointed. It represents the capacity to concentrate, engage deeply, think carefully and stay with a challenge long enough to understand it."
                bgVideo="/assets/video/ekagra-banner.mp4"
                videoPoster="/assets/video/postar/ekagra-banner-poster.jpg"
            />
        </main>
    );
};

export default EkagraPage;
