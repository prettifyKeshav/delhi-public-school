"use client"

import React, { useEffect } from 'react'
import "@/uploads/styles/admission-form/admission-form.css"
import Image from 'next/image'
import CustomSelect from '@/components/frontendcomponents/atoms/CustomSelect'

const AdmissionFormPage = () => {

    useEffect(() => {
        const inputBoxes = document.querySelectorAll(".form-control");
        const handleFocus = function () {
            this.closest(".form-group")?.classList.add("active");
            this.classList.add("valid");
        };
        const handleBlur = function () {
            if (!this.value.trim()) {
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
        <>
            <section>
                <div className="admission-form">
                    <div className="container">
                        <div className="flex-box">
                            <div className="col">
                                <div className="heading">
                                    <h1>Join DPS SPR</h1>
                                </div>
                                <figure>
                                    <Image src="/assets/images/mom-child.png" width={406} height={582} alt="ico" ></Image>
                                </figure>
                            </div>

                            <div className="col2">
                                <figcaption>
                                    <div className="form-wrapper">
                                        <form action="">
                                            <div className="column-group">
                                                <h4>Student Details</h4>
                                                <div className="form form-grid">
                                                    <div className="form-group">
                                                        <input type="text" name="childName" className="form-control" id="childName" />
                                                        <label htmlFor="childName">Child&apos;s Name *</label>
                                                    </div>

                                                    <div className="form-group">
                                                        <input type="text" name="dob" className="form-control" id="dob" />
                                                        <label htmlFor="dob">Date of Birth *</label>
                                                    </div>

                                                    <div className="form-group">
                                                        <CustomSelect
                                                            id="gradeApplying"
                                                            name="gradeApplying"
                                                            placeholder="Grade Applying for"
                                                            options={[
                                                                { value: "Nursery", label: "Nursery" },
                                                                { value: "LKG", label: "LKG" },
                                                                { value: "UKG", label: "UKG" },
                                                                { value: "Grade 1", label: "Grade 1" },
                                                                { value: "Grade 2", label: "Grade 2" },
                                                                { value: "Grade 3", label: "Grade 3" },
                                                                { value: "Grade 4", label: "Grade 4" },
                                                                { value: "Grade 5", label: "Grade 5" },
                                                                { value: "Grade 6", label: "Grade 6" },
                                                                { value: "Grade 7", label: "Grade 7" },
                                                                { value: "Grade 8", label: "Grade 8" },
                                                                { value: "Grade 9", label: "Grade 9" },
                                                                { value: "Grade 10", label: "Grade 10" },
                                                                { value: "Grade 11", label: "Grade 11" },
                                                                { value: "Grade 12", label: "Grade 12" },
                                                            ]}
                                                        />
                                                    </div>

                                                    <div className="form-group">
                                                        <CustomSelect
                                                            id="academicSession"
                                                            name="academicSession"
                                                            placeholder="Academic Session"
                                                            options={[
                                                                { value: "2026-27", label: "2026-27" },
                                                                { value: "2027-28", label: "2027-28" },
                                                                { value: "2028-29", label: "2028-29" },
                                                            ]}
                                                        />
                                                    </div>

                                                    <div className="form-group">
                                                        <input type="text" name="currentSchool" className="form-control" id="currentSchool" />
                                                        <label htmlFor="currentSchool">Current School/ Preschool *</label>
                                                    </div>

                                                    <div className="form-group">
                                                        <input type="text" name="preferredName" className="form-control" id="preferredName" />
                                                        <label htmlFor="preferredName">Preferred Name *</label>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="column-group">
                                                <h4>Parent Details</h4>
                                                <div className="form form-grid">
                                                    <div className="form-group">
                                                        <input type="text" name="fatherName" className="form-control" id="fatherName" />
                                                        <label htmlFor="fatherName">Father&apos;s Name *</label>
                                                    </div>

                                                    <div className="form-group">
                                                        <input type="text" name="motherName" className="form-control" id="motherName" />
                                                        <label htmlFor="motherName">Mother&apos;s Name *</label>
                                                    </div>

                                                    <div className="form-group">
                                                        <input type="tel" name="fatherMobile" className="form-control" id="fatherMobile" />
                                                        <label htmlFor="fatherMobile">Mobile Number *</label>
                                                    </div>

                                                    <div className="form-group">
                                                        <input type="tel" name="motherMobile" className="form-control" id="motherMobile" />
                                                        <label htmlFor="motherMobile">Mobile Number *</label>
                                                    </div>

                                                    <div className="form-group">
                                                        <input type="email" name="fatherEmail" className="form-control" id="fatherEmail" />
                                                        <label htmlFor="fatherEmail">Email ID *</label>
                                                    </div>

                                                    <div className="form-group">
                                                        <input type="email" name="motherEmail" className="form-control" id="motherEmail" />
                                                        <label htmlFor="motherEmail">Email ID *</label>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="column-group">
                                                <h4>Residential &amp; Family Details</h4>
                                                <div className="form form-grid">
                                                    <div className="form-group full">
                                                        <input type="text" name="residentialLocation" className="form-control" id="residentialLocation" />
                                                        <label htmlFor="residentialLocation">Residential Location *</label>
                                                    </div>

                                                    <div className="form-group">
                                                        <CustomSelect
                                                            id="siblingStatus"
                                                            name="siblingStatus"
                                                            placeholder="Sibling (Yes/No)"
                                                            options={[
                                                                { value: "Yes", label: "Yes" },
                                                                { value: "No", label: "No" },
                                                            ]}
                                                        />
                                                    </div>

                                                    <div className="form-group">
                                                        <input type="text" name="siblingDetails" className="form-control" id="siblingDetails" />
                                                        <label htmlFor="siblingDetails">If Sibling- Section &amp; Grade</label>
                                                    </div>

                                                    <div className="form-group">
                                                        <CustomSelect
                                                            id="hearAboutUs"
                                                            name="hearAboutUs"
                                                            placeholder="How did you hear about us?"
                                                            options={[
                                                                { value: "Google", label: "Google / Search Engine" },
                                                                { value: "Social Media", label: "Social Media" },
                                                                { value: "Friend / Family", label: "Friend / Family" },
                                                                { value: "Advertisement", label: "Advertisement" },
                                                                { value: "Website / Blog", label: "Website / Blog" },
                                                                { value: "Event / Seminar", label: "Event / Seminar" },
                                                                { value: "Other", label: "Other" },
                                                            ]}
                                                        />
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="column-group">
                                                <h4>Additional Notes</h4>
                                                <div className="form form-grid">
                                                    <div className="form-group full">
                                                        <textarea name="additionalInfo" id="additionalInfo" className="form-control"></textarea>
                                                        <label htmlFor="additionalInfo">Any additional information you would like to share:</label>
                                                    </div>

                                                    <div className="form-group full">
                                                        <textarea name="questionsRemarks" id="questionsRemarks" className="form-control"></textarea>
                                                        <label htmlFor="questionsRemarks">Questions/ Remarks</label>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="submit-btn full">
                                                <button className={`btn primary-btn`} type='button'>
                                                    <span>Submit</span>
                                                    <svg
                                                        width="23"
                                                        height="23"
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
                                </figcaption>
                            </div>
                        </div >
                    </div >
                </div >
            </section >
        </>
    )
}

export default AdmissionFormPage