"use client";

import React from "react";
import { useModalStore } from "@/store/modelStore";

const SafetyPopup = () => {
    const isOpen = useModalStore((state) => state.isSafetyOpen);
    const safetyData = useModalStore((state) => state.safetyData);
    const closeSafety = useModalStore((state) => state.closeSafety);

    return (
        <>
            <div
                className={`overlay ${isOpen ? "is-open" : ""}`}
                onClick={closeSafety}
            />
            <div
                className={`safety-popup ${isOpen ? "is-open" : ""}`}
                role="dialog"
                aria-modal="true"
                aria-label={safetyData?.title || "Safety Details"}
            >
                <button
                    type="button"
                    className="safety-popup__close"
                    onClick={closeSafety}
                    aria-label="Close safety details"
                >
                    <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                    >
                        <path
                            d="M4 4L20 20M20 4L4 20"
                            stroke="#1C5D29"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                        />
                    </svg>
                </button>

                {safetyData && (
                    <div className="safety-popup__grid">
                        <div className="safety-popup__media">
                            <img
                                src={safetyData.imageSrc}
                                alt={safetyData.title}
                            />
                        </div>

                        <div className="safety-popup__body">
                            <h3>{safetyData.title}</h3>
                            <div className="safety-popup__divider" />
                            <div className="safety-popup__desc">
                                <p>{safetyData.desc}</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
};

export default SafetyPopup;
