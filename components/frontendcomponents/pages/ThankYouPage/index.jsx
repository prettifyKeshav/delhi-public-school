import React from 'react'
import "@/uploads/styles/thank-you/thank-you.css"
import CustomButton from '../../atoms/CustomButton'

const ThankYouPage = () => {
    return (
        <section className="thank-you-page">
            <div className="container">
                <div className="thank-you-card">
                    <h1>Thank You!</h1>
                    <p>
                        Thanks for reaching out to us. Your message has been received, and our school admissions &amp; support team will connect with you shortly.
                    </p>

                    <div className="thank-you-actions">
                        <CustomButton urlLink="/" className="btn primary-btn" text="Back to Home" />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ThankYouPage
