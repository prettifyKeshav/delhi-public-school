import React from 'react'
import Image from 'next/image'

const AdmissionRegistrationGuidelines = () => {
    return (
        <>
            <section>
                <div className="admission-registration-guidelines">
                    <div className="container">
                        <div className="flex-box">
                            <div className="col">
                                <div className="heading">
                                    <h2>Admission and Registration Guidelines</h2>
                                </div>
                                <figure>
                                    <Image src="/assets/images/tree.png" width={489} height={463} alt="ico" ></Image>
                                </figure>
                            </div>
                            <div className="col2">
                                <ul className="timeline-steps">
                                    <li>Visit the Apply Now Page at the top right corner and select the campus of your choice.</li>
                                    <li>To begin the process, please enter your phone number and verify your number through OTP and create your account.</li>
                                    <li>Fill out the EOI form with details for the child &amp; parents/guardian and submit it.</li>
                                    <li>Once the age criteria and seat availability (in the grade you applied) match, you may proceed to pay the registration fee (non-refundable).</li>
                                    <li>Then you complete the admission form and attach the documents. Please ensure that the form is complete and reviewed for accuracy before submission. Once submitted, no further changes will be allowed.</li>
                                    <li>After submission, a PDF file of the completed form can be downloaded for your records.</li>
                                    <li>To apply for more than one child, log in from your existing account and start a NEW APPLICATION for the second child.</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default AdmissionRegistrationGuidelines