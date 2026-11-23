import React from 'react'

const DetailsSec = () => {
    return (
        <section className="details-section">
            <div className="details-sec">
                <div className="container">
                    <div className="details-grid">
                        <div className="detail-col">
                            <h3>Address</h3>
                            <div className="contact-item">
                                <div className="icon-wrap" aria-hidden="true">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M12 21C16 17.5 19 14.4183 19 10C19 6.13401 15.866 3 12 3C8.13401 3 5 6.13401 5 10C5 14.4183 8 17.5 12 21Z" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                                        <circle cx="12" cy="10" r="2.5" stroke="#FFFFFF" strokeWidth="1.6"/>
                                    </svg>
                                </div>
                                <div className="text-wrap">
                                    <p>Southern Peripheral Road,</p>
                                    <p>Sector 70-A, Gurugram.</p>
                                </div>
                            </div>
                            <a
                                href="https://maps.google.com/?q=Delhi+Public+School+Sector+70A+Gurugram"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="action-link"
                            >
                                <span className="link-content">
                                    Get Directions
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                        <path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                                    </svg>
                                </span>
                            </a>
                        </div>

                        <div className="detail-col">
                            <h3>Call us</h3>
                            <div className="contact-item">
                                <div className="icon-wrap" aria-hidden="true">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M5 4H9L11 9L8.5 10.5C9.57 12.67 11.33 14.43 13.5 15.5L15 13L20 15V19C20 19.5304 19.7893 20.0391 19.4142 20.4142C19.0391 20.7893 18.5304 21 18 21C14.0993 20.763 10.4202 19.1065 7.65685 16.3431C4.8935 13.5798 3.23705 9.9007 3 6C3 5.46957 3.21071 4.96086 3.58579 4.58579C3.96086 4.21071 4.46957 4 5 4Z" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                                    </svg>
                                </div>
                                <div className="text-wrap">
                                    <a href="tel:+919999386789">+91 99993 86789</a>
                                    <a href="tel:+918130203784">+91 81302 03784</a>
                                </div>
                            </div>
                            <a
                                href="https://wa.me/919999386789"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="action-link"
                            >
                                <span className="link-content">
                                    Whatsapp
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                        <path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                                    </svg>
                                </span>
                            </a>
                        </div>

                        <div className="detail-col">
                            <h3>Write us</h3>
                            <div className="contact-item">
                                <div className="icon-wrap" aria-hidden="true">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M4 6H20C20.55 6 21 6.45 21 7V17C21 17.55 20.55 18 20 18H4C3.45 18 3 17.55 3 17V7C3 6.45 3.45 6 4 6Z" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                                        <path d="M3 7L12 13L21 7" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                                    </svg>
                                </div>
                                <div className="text-wrap">
                                    <a href="mailto:admissions@dpsspr.school">admissions@dpsspr.school</a>
                                    <a href="mailto:hr@dpsspr.school">hr@dpsspr.school</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default DetailsSec
