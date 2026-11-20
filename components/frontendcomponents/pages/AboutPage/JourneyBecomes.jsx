import React from 'react'

const journeyData = {
    cards: [
        {
            id: 1,
            title: "The Question That Changes Everything.",
            paragraphs: [
                "Every great discovery begins with a question.",
                "Children investigate, experiment, connect ideas and challenge assumptions. Through inquiry-led learning and purposeful projects, they move beyond remembering answers to discovering how things work, why they matter and what might be possible.",
            ],
            highlight: "Inquiry. Discovery. Deeper Thinking.",
            bg: "light",
        },
        {
            id: 2,
            title: "The Question That Changes Everything.",
            paragraphs: [
                "Every great discovery begins with a question.",
                "Children investigate, experiment, connect ideas and challenge assumptions. Through inquiry-led learning and purposeful projects, they move beyond remembering answers to discovering how things work, why they matter and what might be possible.",
            ],
            highlight: "Inquiry. Discovery. Deeper Thinking.",
            bg: "dark",
        },
        {
            id: 3,
            title: "Student Enterprises",
            paragraphs: [
                "Ideas turn into action when students build, pitch and run real ventures.",
                "From market research to product design and sales, learners experience ownership, collaboration and the responsibility of creating value for others.",
            ],
            highlight: "Ideate. Build. Lead.",
            bg: "light",
        },
        {
            id: 4,
            title: "Leadership Opportunities.",
            paragraphs: [
                "Leadership is practised daily — not reserved for a few.",
                "Through student councils, house systems, peer mentoring and event organisation, every child learns to listen, decide, inspire and take responsibility.",
            ],
            highlight: "Voice. Responsibility. Influence.",
            bg: "dark",
        },
        {
            id: 5,
            title: "Community Service",
            paragraphs: [
                "Learning extends beyond the classroom into meaningful service.",
                "Students engage with local communities, identify real needs and design solutions that create lasting impact while developing empathy and civic sense.",
            ],
            highlight: "Empathy. Action. Impact.",
            bg: "light",
        },
        {
            id: 6,
            title: "Outdoor Expeditions",
            paragraphs: [
                "The outdoors becomes a powerful classroom.",
                "Treks, camps and field explorations build resilience, teamwork and a deep connection with nature while teaching students to navigate challenges beyond textbooks.",
            ],
            highlight: "Explore. Endure. Discover.",
            bg: "dark",
        },
        {
            id: 7,
            title: "Performing Arts",
            paragraphs: [
                "Expression finds its stage through music, dance, theatre and more.",
                "Students refine their craft, collaborate across disciplines and learn the discipline, confidence and joy that come from performing with purpose.",
            ],
            highlight: "Create. Express. Perform.",
            bg: "light",
        },
        {
            id: 8,
            title: "Global Collaborations",
            paragraphs: [
                "Boundaries dissolve when classrooms connect across the world.",
                "Through exchange programmes, virtual partnerships and joint projects, students gain global perspectives and learn to work with diverse cultures and ideas.",
            ],
            highlight: "Connect. Collaborate. Belong.",
            bg: "dark",
        },
        {
            id: 9,
            title: "Moments of wonder",
            paragraphs: [
                "Wonder is the beginning of every meaningful learning journey.",
                "Whether through science experiments, storytelling, quiet reflection or unexpected discoveries, these moments spark curiosity and stay with students for life.",
            ],
            highlight: "Curiosity. Awe. Possibility.",
            bg: "light",
        },
    ],
}

const JourneyBecomes = () => {
    const { heading, cards } = journeyData

    return (
        <section>
            <div className="journey-becomes">
                <div className="container">
                    <div className="heading">
                        <h2>A Journey of “What if” <br /> Becomes “What is”</h2>
                        <p><strong>A world of questions, discoveries and possibilities."</strong></p>
                        <p>At DPS SPR, children don't just learn about the world. They question it, explore it, create within it and discover how they can make it better. From the first spark of curiosity to an idea brought to life, every experience is an opportunity to think deeply, act courageously, create meaningfully and grow into one's possibilities.</p>
                    </div>

                    <div className="grid-box">
                        {cards.map((card) => (
                            <div
                                key={card.id}
                                className="col">
                                <div className="title">
                                    {card.title && <h3>{card.title}</h3>}
                                </div>

                                <div className="caption">
                                    {card.paragraphs.map((para, index) => (
                                        <p key={index}>{para}</p>
                                    ))}

                                    {card.highlight && (
                                        <p>
                                            <strong>{card.highlight}</strong>
                                        </p>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default JourneyBecomes