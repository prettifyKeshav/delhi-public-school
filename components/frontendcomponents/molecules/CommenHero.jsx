import React from 'react';
import Image from 'next/image';
import CustomButton from '../atoms/CustomButton';
import '@/uploads/styles/component/component.css';


const CommenHero = ({
    title,
    description,
    button,
    btnText,
    btnLink = '#',
    btnClass = 'btn primary-btn',
    bgImage,
    bgVideo,
    videoPoster,
    overlay = true,
    className = '',
    children
}) => {
    const buttonData = button || (btnText ? { text: btnText, urlLink: btnLink, className: btnClass } : null);

    return (
        <section className={`common-hero-section ${className}`.trim()}>
            <div className="common-hero-bg">
                {bgVideo ? (
                    <video
                        autoPlay
                        muted
                        loop
                        playsInline
                        poster={videoPoster}
                        className="common-hero-bg-media"
                    >
                        <source src={bgVideo} type="video/mp4" />
                        Your browser does not support the video tag.
                    </video>
                ) : bgImage ? (
                    <Image
                        src={bgImage}
                        alt={typeof title === 'string' ? title : 'Hero banner'}
                        fill
                        priority
                        sizes="100vw"
                        className="common-hero-bg-media"
                    />
                ) : null}
            </div>

            {overlay && <div className="common-hero-overlay" aria-hidden="true" />}

            <div className="container-fluid">
                <div className="common-hero-content heading">
                    {title && (typeof title === 'string' ? <h1>{title}</h1> : title)}
                    {description && (typeof description === 'string' ? <p>{description}</p> : description)}
                    {buttonData && buttonData.text && (
                        <div className="common-hero-btn">
                            <CustomButton
                                urlLink={buttonData.urlLink || '#'}
                                text={buttonData.text}
                                className={buttonData.className || 'btn primary-btn'}
                            />
                        </div>
                    )}
                    {children}
                </div>
            </div>
        </section>
    );
};

export default CommenHero;
