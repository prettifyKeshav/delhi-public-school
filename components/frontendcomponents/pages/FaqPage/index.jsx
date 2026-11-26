import React from 'react'
import "@/uploads/styles/faq/faq.css"
import Accordion from '../../molecules/Accordion';
import Image from "next/image";


const FaqPage = () => {

    const timelineData = [
        {
            id: 1,
            mainTitle: "What is the admission process for the academic year 2027-28?",
            paragraph:
                "Our admission process begins with submitting an online enquiry form, followed by an interaction with the admission team. For specific grades, there may be a baseline assessment. Once selected, parents will be invited to complete the enrolment formalities.",
        },
        {
            id: 2,
            mainTitle: "Which curriculum does DPS SPR Gurugram follow?",
            paragraph:
                "DPS SPR Gurugram offers both CBSE and Cambridge curricula, giving families the flexibility to choose the pathway that best suits their child’s learning style and future goals.",
        },
        {
            id: 3,
            mainTitle: "What is the student-teacher ratio in the classrooms?",
            paragraph:
                "The school maintains an ideal student-teacher ratio with 1:10 in Pre-Nursery, 1:11 in Nursery and 1:12 in Preparatory, ensuring every child receives personal attention and individualised support.",
        },
        {
            id: 4,
            mainTitle: "Are transport facilities available for students?",
            paragraph:
                "Yes. The school operates a fleet of air-conditioned, GPS-enabled buses fitted with CCTV cameras to ensure safe and comfortable commuting for students.",
        },
        {
            id: 5,
            mainTitle: "What co-curricular activities are offered?",
            paragraph:
                "Students can explore a wide range of co-curricular activities including swimming, football, cricket, basketball, tennis, skating, taekwondo, shooting, theatre, fine arts, music, robotics, AI & coding, and various clubs that nurture creativity, leadership and teamwork.",
        },
        {
            id: 6,
            mainTitle: "How does the school ensure student safety?",
            paragraph:
                "Student safety is prioritised through 24×7 CCTV surveillance, trained security personnel, GPS-enabled transport with CCTV, a strict Child Protection Policy, regular staff training on POCSO & POSH, a well-equipped infirmary, and professional counselling support.",
        },
    ];

    return (
        <>
            <section>
                <div className="faq-sec">
                    <div className="container">
                        <div className="heading">
                            <h1>Frequently Asked Questions</h1>
                        </div>

                        <div className="flex-box">
                            <figcaption>
                                <Accordion
                                    data={timelineData}
                                />
                            </figcaption>

                            <figure>
                                <Image src="/assets/images/faq-board.png" width={445} height={393} alt="ico" ></Image>
                            </figure>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default FaqPage