import React from 'react'
import Image from 'next/image'

const ConnectionPossibility = () => {

    const data = [
        {
            title: "Voices That Inspire",
            description: "We connect students with professionals, artists, authors, scientists, entrepreneurs and other inspiring individuals who bring their experiences to life. These interactions open windows to new ideas, introduce children to diverse possibilities and help them imagine the many paths their futures may hold.",
            imgURL: "/assets/images/Parent-community/1.png",
        },
        {
            title: "Culture, Stories & Shared Traditions",
            description: "Our community is enriched by the many cultures, languages, traditions and experiences that families bring. Through cultural celebrations, storytelling, artistic expressions and intergenerational exchanges, children learn to appreciate differences, discover common ground and celebrate the richness of belonging together.",
            imgURL: "/assets/images/Parent-community/2.png",
        },
        {
            title: "Learning Beyond School Gates",
            description: "The world around us is a living classroom. Through community visits, local explorations, real-world projects and collaborations with relevant organisations, we help children connect classroom concepts with everyday life and understand the people, places and systems that shape their world.",
            imgURL: "/assets/images/Parent-community/3.png",
        },
        {
            title: "Kindness in Action",
            description: "We nurture the belief that even the smallest act of kindness can make a meaningful difference. Through age-appropriate service projects, environmental initiatives and community outreach, children learn to care for others, respect their surroundings and take responsibility for the world they share.",
            imgURL: "/assets/images/Parent-community/4.png",
        },
        {
            title: "A Community That Grows Together",
            description: "We aspire to build enduring relationships with local organisations, community partners, former families and, as our school grows, our alumni. By sharing knowledge, celebrating achievements and creating opportunities to contribute, we hope to build a community that supports children today and remains connected through the years.",
            imgURL: "/assets/images/Parent-community/5.png",
        },
    ]

    return (
        <>
            <section>
                <div className="connection-possibility">
                    <div className="container">
                        <div className="heading">
                            <h2>A Wider World of Care, Connection & Possibility</h2>
                            <p>A child’s world becomes richer when learning extends beyond the classroom. At DPS SPR, we aspire to bring families, educators, professionals, local partners and the wider community together to inspire curiosity, nurture empathy and create opportunities for meaningful contribution. Every connection offers a chance to discover something new and make a difference.</p>
                        </div>
                        {
                            data.map((item, index) => {
                                return (
                                    <div className="flex-box" key={index}>
                                        <figure>
                                            <Image src={item.imgURL} width={312} height={312} alt="ico" ></Image>
                                        </figure>

                                        <figcaption>
                                            <h3>{item.title}</h3>
                                            <p>{item.description}</p>
                                        </figcaption>
                                    </div>
                                )
                            })
                        }
                    </div>


                </div>
            </section>
        </>
    )
}

export default ConnectionPossibility