"use client";

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useModalStore } from '@/store/modelStore'
import SafetyPopup from '@/components/frontendcomponents/organisms/Modal/SafetyPopup'

const ChildSafetyCategory = () => {
    const openSafety = useModalStore((state) => state.openSafety);

    const data = [
        {
            title: "Safety at Our School",
            desc: "Our school opens in April 2027, and we know that choosing a school that has not yet opened means trusting us before you can see it in action. We do not take that trust lightly. That is why safety is being designed into our campus, our staff selection and our daily routines from the first day of planning, not added.Our school opens in April 2027, and we know that choosing a school that has not yet opened means trusting us before you can see it in action. We do not take that trust lightly. That is why safety is being designed into our campus, our staff selection and our daily routines from the first day of planning, not added.",
            imageSrc: "/assets/images/child-safety/1.jpg"
        },
        {
            title: "A Campus Designed for Security",
            desc: "Our campus is being planned in layers, from the main gate to reception to the academic blocks, with each layer acting as a checkpoint. There will be a single controlled entry, and every visitor will be verified, logged and escorted. CCTV will cover the campus without blind spots and will be actively monitored, not.",
            imageSrc: "/assets/images/child-safety/2.jpg"
        },
        {
            title: "Protecting Every Child",
            desc: "Every adult who joins our campus, including teachers, drivers, security staff, housekeeping and contract workers, will undergo police verification and background checks before their first day with children. As a new school, we are building our culture from scratch, and we are building it around a two-adult principle, so no child is.",
            imageSrc: "/assets/images/child-safety/3.jpg"
        },
        {
            title: "Fire and Structural Safety",
            desc: "Our buildings are being designed with fire-resistant materials, clearly marked exits on every floor, and corridors that stay clear. Our youngest learners will be on the ground floor. Alarms, extinguishers and sprinklers will be installed and tested, and we will not welcome students until the required fire and structural safety.",
            imageSrc: "/assets/images/child-safety/4.jpg"
        },
        {
            title: "Safe Travel To and From School",
            desc: "Our buses will be GPS-tracked, so parents can follow the journey in real time, and every bus will carry speed governors, CCTV, a first-aid kit and a fire extinguisher. A trained woman attendant will travel on every route. Children will be counted when they board and when they alight, and each bus will be checked at the end of.",
            imageSrc: "/assets/images/child-safety/5.jpg"
        },
        {
            title: "Prepared for Emergencies",
            desc: "We are writing a documented emergency plan covering fire, earthquake, medical emergencies, security threats and severe pollution days. Every staff member will be trained in their role within a clear chain of command before students arrive, and every class will have an assigned assembly point. Parents will be kept informed.",
            imageSrc: "/assets/images/child-safety/6.jpg"
        },
        {
            title: "Health and Wellbeing",
            desc: "Our medical room will be staffed by a qualified nurse and supported by visiting doctors and a tie-up with a nearby hospital. We will keep a record of every child's allergies and medical conditions, collected at admission, with individual care plans where needed. Students will have regular health screenings, including vision checks,",
            imageSrc: "/assets/images/child-safety/7.jpg"
        },
        {
            title: "Keeping Children Safe Online",
            desc: "Today's children grow up as much online as offline, and we believe digital safety deserves the same seriousness as physical safety. Our approach is built on the CBSE Guidelines for Safe and Effective Use of Internet and Digital Technologies in Schools and School Buses. As those guidelines recommend, our student.",
            imageSrc: "/assets/images/child-safety/8.jpg"
        },
        {
            title: "Emotional and Psychological Safety",
            desc: "A safe school is one where every child feels they belong. Trained counsellors will be part of our team from day one, and every teacher will be trained to notice when a child is struggling. Students will be able to raise concerns through a confidential reporting channel, and our anti-bullying policy will be applied consistently.",
            imageSrc: "/assets/images/child-safety/9.jpg"
        },
        {
            title: "A Healthy Environment",
            desc: "Gurugram's air quality is a reality we are designing around. Classrooms are being planned with air filtration, and air quality will be monitored, with outdoor activities scheduled according to the day's readings. Drinking water will be purified and tested regularly. Our kitchen will be FSSAI-licensed and audited for hygiene, and.",
            imageSrc: "/assets/images/child-safety/10.jpg"
        },
        {
            title: "Safe Spaces to Learn and Play",
            desc: "Our laboratories will be equipped with protective gear, with hazardous materials securely stored and students always supervised. Playgrounds will have impact-absorbing surfaces and age-appropriate zones, and sports will be led by qualified coaches with clear protocols for injuries. All facilities and equipment will be.",
            imageSrc: "/assets/images/child-safety/11.jpg"
        }
    ]

    return (
        <>
            <section>
                <div className="child-safety-catgeory">
                    {
                        data.map((item, index) => {
                            return (
                                <div className="flex-box" key={index}>
                                    <figcaption>
                                        <h3>{item.title}</h3>
                                        <p>{item.desc}</p>

                                        <Link
                                            href="#"
                                            className={`btn `}
                                            onClick={(e) => {
                                                e.preventDefault();
                                                openSafety(item);
                                            }}
                                        >
                                            <span>READ MORE</span>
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
                                        </Link>

                                    </figcaption>

                                    <figure>
                                        <Image src={item.imageSrc} width={376} height={283} alt="ico" ></Image>
                                    </figure>
                                </div>
                            )
                        })
                    }
                </div>
            </section>
            <SafetyPopup />
        </>
    )
}

export default ChildSafetyCategory