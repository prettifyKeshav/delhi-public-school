import Link from "next/link";
import Image from "next/image";
import "@/uploads/styles/header/header.css";
import CustomButton from "../atoms/CustomButton";
import VideoPop from "./Modal/VideoPop";
import Overlay from "../atoms/Overlay";
import FooterStrip from "../atoms/FooterStrip";

const Footer = () => {
    return (
        <>
            <footer>
                <div className="top-sec">
                    <div className="container">
                        <div className="flex-box">
                            <div className="contact-items">
                                <Link href="tel:+919999386789" className="contact-item">
                                    <div className="icon">
                                        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                                            <rect x="5" y="2" width="14" height="20" rx="3" ry="3" />
                                            <line x1="12" y1="18" x2="12.01" y2="18" strokeWidth="2.5" />
                                        </svg>
                                    </div>
                                    <div className="info">
                                        <span className="label">Mobile</span>
                                        <span className="value">+91 99993 86789</span>
                                    </div>
                                </Link>

                                <div className="divider" />

                                <Link href="tel:+918130203784" className="contact-item">
                                    <div className="icon">
                                        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                                        </svg>
                                    </div>
                                    <div className="info">
                                        <span className="label">Mobile</span>
                                        <span className="value">+91 81302 03784</span>
                                    </div>
                                </Link>

                                <div className="divider" />

                                <Link href="mailto:admissions@dpsspr.school" className="contact-item">
                                    <div className="icon">
                                        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                                            <rect x="2" y="4" width="20" height="16" rx="2" />
                                            <path d="M22 7L12 13L2 7" />
                                        </svg>
                                    </div>
                                    <div className="info">
                                        <span className="label">Email Us</span>
                                        <span className="value">admissions@dpsspr.school</span>
                                    </div>
                                </Link>
                            </div>

                            <CustomButton text="Admission Enquiry" urlLink="/admission-form" className="primary-btn" />

                        </div>
                    </div>
                </div>

                <div className="bottom-sec">

                    <div className="video-container">
                        <video
                            width="320"
                            height="240"
                            poster="/assets/video/poster/home-banner.png"
                            autoPlay
                            muted
                            loop
                            playsInline
                        >
                            <source src="/assets/video/footer-video.mp4" type="video/mp4" />
                        </video>
                    </div>
                    <div className="container">
                        <div className="grid-box">
                            <div className="grid-box-item">
                                <figure>
                                    <Image
                                        src="/assets/logo-white.svg"
                                        width={220}
                                        height={90}
                                        alt="Delhi Public School Southern Peripheral Road"
                                    />
                                </figure>

                                <div className="col-md">
                                    <h6>Newsletter</h6>
                                    <form>
                                        <input
                                            type="email"
                                            name="email"
                                            placeholder="Enter Email"
                                            aria-label="Enter Email"
                                            required
                                        />
                                        <button type="submit" className="btn white-btn">Subscribe</button>
                                    </form>
                                </div>
                            </div>

                            <div className="grid-box-item">
                                <div className="col-md">
                                    <h6>About Us</h6>
                                    <ul>
                                        <li><Link href="/about-us">About DPS SPR</Link></li>
                                        <li><Link href="/mission-vision">Mission &amp; Vision</Link></li>
                                        <li><Link href="/our-programs">Our Programs</Link></li>
                                        <li><Link href="/why-choose-us">Why Choose Us</Link></li>
                                        <li><Link href="/leadership">Leadership</Link></li>
                                        <li><Link href="/blogs">Blog</Link></li>
                                        <li><Link href="/career">Careers</Link></li>
                                        <li><Link href="/faq">FAQ</Link></li>
                                    </ul>
                                </div>

                                <div className="col-md">
                                    <h6>Admissions</h6>
                                    <ul>
                                        <li><Link href="/admission-process">Admission Process</Link></li>
                                        <li><Link href="/admissions">Apply Now</Link></li>
                                        <li><Link href="/admissions">Foundation (Nursery–UKG)</Link></li>
                                        <li><Link href="/admissions">Primary (Grade 1–5)</Link></li>
                                        <li><Link href="/admissions">Middle (Grade 6–7)</Link></li>
                                        <li><Link href="/virtual-tour">Virtual Tour</Link></li>
                                    </ul>
                                </div>

                                <div className="col-md">
                                    <h6>Locate Us</h6>

                                    <div className="contact-items">
                                        <div className="contact-item">
                                            <div className="icon">
                                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                                                    <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                                                    <circle cx="12" cy="10" r="2.5" />
                                                </svg>
                                            </div>
                                            <div className="info">
                                                <span className="value">
                                                    Southern Peripheral Road, Sector 70-A, Gurugram.
                                                </span>
                                            </div>
                                        </div>

                                        <div className="contact-item">
                                            <div className="icon">
                                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                                                    <rect x="2" y="4" width="20" height="16" rx="2" />
                                                    <path d="M22 7L12 13L2 7" />
                                                </svg>
                                            </div>
                                            <div className="info">
                                                <span className="label">Email</span>
                                                <Link className="value" href="mailto:admissions@dpsspr.school">
                                                    admissions@dpsspr.school
                                                </Link>
                                                <Link className="value" href="mailto:hr@dpsspr.school">
                                                    hr@dpsspr.school
                                                </Link>
                                            </div>
                                        </div>

                                        <div className="contact-item">
                                            <div className="icon">
                                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                                                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                                                </svg>
                                            </div>
                                            <div className="info">
                                                <span className="label">Phone</span>
                                                <Link className="value" href="tel:+919999386789">
                                                    +91 99993 86789
                                                </Link>
                                                <Link className="value" href="tel:+918130203784">
                                                    +91 81302 03784
                                                </Link>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="social-icons">
                                        <Link href="https://x.com/" target="_blank" rel="noopener noreferrer" aria-label="X">
                                            <svg viewBox="0 0 24 24" width="24" height="24">
                                                <path fill="currentColor" d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.6 5.6 22H2.4l7.3-8.4L1.9 2h6.5l4.5 6.8L18.9 2Zm-1.1 18h1.7L7.4 3.9H5.6L17.8 20Z" />
                                            </svg>
                                        </Link>

                                        <Link href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                                            <svg viewBox="0 0 24 24" width="24" height="24">
                                                <path fill="currentColor" d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4z" />
                                            </svg>
                                        </Link>

                                        <Link href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                                            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <rect x="3" y="3" width="18" height="18" rx="5" />
                                                <circle cx="12" cy="12" r="4" />
                                                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                                            </svg>
                                        </Link>

                                        <Link href="https://in.linkedin.com/company/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                                            <svg viewBox="0 0 24 24" width="24" height="24">
                                                <path fill="currentColor" d="M6.94 5a2 2 0 1 1-4-.002a2 2 0 0 1 4 .002M7 8.48H3V21h4zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91z" />
                                            </svg>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bottom-footer">
                    <div className="flex-box">
                        <p>© DPS SPR. All rights reserved.</p>

                        <span>Made by passion

                            <Link
                                href="https://www.prettifycreative.com/"
                                className="prettify"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <figure>
                                    <Image
                                        src="/assets/icon/prettify-light.svg"
                                        width={57}
                                        height={21}
                                        alt="Prettify Creative"
                                    />
                                </figure>
                            </Link>
                        </span>
                    </div>

                    <ul>
                        <li>
                            <Link href="/privacy-policy">Privacy Policy</Link>
                        </li>
                        <li>
                            <Link href="/terms-condition">Terms &amp; Conditions</Link>
                        </li>
                        <li>
                            <Link href="/cookie-policy">Cookie Policy</Link>
                        </li>
                        <li>
                            <Link href="/disclaimer">Disclaimer</Link>
                        </li>
                    </ul>
                </div>

            </footer>
            <Overlay />
            <VideoPop />
            <FooterStrip />
        </>
    );
};

export default Footer;