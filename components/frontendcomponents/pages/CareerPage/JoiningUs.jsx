"use client"

import React, { useEffect, useState } from 'react'
import CustomSelect from '@/components/frontendcomponents/atoms/CustomSelect'

const JoiningUs = () => {
    const [fileName, setFileName] = useState('')

    useEffect(() => {
        const inputBoxes = document.querySelectorAll(".joining-us .form-control");
        const handleFocus = function () {
            this.closest(".form-group")?.classList.add("active");
            this.classList.add("valid");
        };
        const handleBlur = function () {
            if (!this.value?.trim()) {
                this.closest(".form-group")?.classList.remove("active");
                this.classList.remove("valid");
            }
        };
        inputBoxes.forEach((inputBox) => {
            inputBox.addEventListener("focus", handleFocus);
            inputBox.addEventListener("blur", handleBlur);
        });
        return () => {
            inputBoxes.forEach((inputBox) => {
                inputBox.removeEventListener("focus", handleFocus);
                inputBox.removeEventListener("blur", handleBlur);
            });
        };
    }, []);

    return (
        <section>
            <div className="joining-us" id="Joining_Us">
                <div className="container">
                    <div className="heading">
                        <h2>Interested in Joining Us?</h2>
                        <p>Join us in inspiring young minds and nurturing curiosity.</p>
                    </div>

                    <div className="joining-form-wrap">
                        <form action="" className="form form-grid">
                            <div className="form-group">
                                <input type="text" name="firstName" className="form-control" id="firstName" />
                                <label htmlFor="firstName">First Name *</label>
                            </div>

                            <div className="form-group">
                                <input type="text" name="lastName" className="form-control" id="lastName" />
                                <label htmlFor="lastName">Last Name *</label>
                            </div>

                            <div className="form-group">
                                <input type="email" name="email" className="form-control" id="careerEmail" />
                                <label htmlFor="careerEmail">Email *</label>
                            </div>

                            <div className="form-group">
                                <input type="tel" name="phone" className="form-control" id="careerPhone" />
                                <label htmlFor="careerPhone">Phone *</label>
                            </div>

                            <div className="form-group">
                                <CustomSelect
                                    id="applyFor"
                                    name="applyFor"
                                    placeholder="Apply for *"
                                    options={[
                                        { value: "Primary Teacher", label: "Primary Teacher" },
                                        { value: "TGT", label: "TGT" },
                                        { value: "PGT", label: "PGT" },
                                        { value: "School Leadership", label: "School Leadership" },
                                        { value: "Educational Support", label: "Educational Support" },
                                    ]}
                                />
                            </div>

                            <div className="form-group file-group">
                                <label htmlFor="cvUpload" className="file-upload-label">
                                    <span className="file-text">
                                        {fileName || "Attach your CV *"}
                                    </span>
                                    <svg
                                        width="18"
                                        height="18"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.8"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        aria-hidden="true"
                                    >
                                        <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
                                    </svg>
                                </label>
                                <input
                                    type="file"
                                    id="cvUpload"
                                    name="cv"
                                    accept=".pdf,.doc,.docx"
                                    className="file-input-hidden"
                                    onChange={(e) => {
                                        const file = e.target.files?.[0];
                                        setFileName(file ? file.name : "");
                                    }}
                                />
                                <small className="file-hint">Pdf, Docx (max size 2mb)</small>
                            </div>

                            <div className="form-group full">
                                <textarea name="message" id="careerMessage" className="form-control"></textarea>
                                <label htmlFor="careerMessage">Message</label>
                            </div>

                            <div className="submit-btn full">
                                <button className="btn primary-btn" type="button">
                                    <span>Submit</span>
                                    <svg
                                        width="20"
                                        height="20"
                                        viewBox="0 0 20 20"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="arrow-icon"
                                        aria-hidden="true"
                                    >
                                        <path
                                            d="M14.75 12.95C14.75 13.1158 14.6842 13.2747 14.5669 13.3919C14.4497 13.5092 14.2908 13.575 14.125 13.575C13.9592 13.575 13.8003 13.5092 13.6831 13.3919C13.5658 13.2747 13.5 13.1158 13.5 12.95V7.38333L6.31667 14.5667C6.25945 14.6281 6.19045 14.6773 6.11378 14.7115C6.03712 14.7456 5.95436 14.764 5.87044 14.7655C5.78652 14.767 5.70316 14.7515 5.62534 14.7201C5.54751 14.6887 5.47682 14.6419 5.41747 14.5825C5.35812 14.5232 5.31133 14.4525 5.2799 14.3747C5.24846 14.2968 5.23303 14.2135 5.23451 14.1296C5.23599 14.0456 5.25436 13.9629 5.28852 13.8862C5.32268 13.8096 5.37193 13.7406 5.43333 13.6833L12.6167 6.5H7.05C6.88424 6.5 6.72527 6.43415 6.60806 6.31694C6.49085 6.19973 6.425 6.04076 6.425 5.875C6.425 5.70924 6.49085 5.55027 6.60806 5.43306C6.72527 5.31585 6.88424 5.25 7.05 5.25H14.125C14.208 5.25148 14.2899 5.26844 14.3667 5.3C14.4794 5.34842 14.5756 5.42853 14.6437 5.53061C14.7117 5.63268 14.7487 5.75233 14.75 5.875V12.95Z"
                                            fill="white"
                                        />
                                    </svg>
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default JoiningUs
