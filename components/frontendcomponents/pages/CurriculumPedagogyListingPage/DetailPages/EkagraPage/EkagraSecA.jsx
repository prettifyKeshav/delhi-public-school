import React from 'react'
import Image from 'next/image'

const EkagraSecA = () => {

    const data = [
        {
            title: "The Power to Focus",
            desc: "At DPS SPR, attention is treated as something that can be developed. Children need opportunities to observe, listen, question, make, reflect, persevere and think without constant distraction.",
            imageSrc: "/assets/images/curriculum-pedagogy/details-pages/ekagra/1.jpg"
        },
        {
            title: "Capacity Precedes the Tool",
            desc: "We believe that capacity precedes the tool. Children first need the ability to direct their own attention, imagination, judgement and voice.",
            imageSrc: "/assets/images/curriculum-pedagogy/details-pages/ekagra/2.jpg"
        },
        {
            title: "Deep Learning",
            desc: "Ekagra develops the foundations for deep learning—engaging carefully, thinking critically, and staying with a challenge.",
            imageSrc: "/assets/images/curriculum-pedagogy/details-pages/ekagra/3.jpg"
        },
        {
            title: "Technology with Purpose",
            desc: "Technology has a place in learning. But let tools support learning, not replace observation, independent thought or judgement.",
            imageSrc: "/assets/images/curriculum-pedagogy/details-pages/ekagra/4.jpg"
        },

    ]
    return (
        <>
            <section>
                <div className="ekagra-secA">
                    {
                        data.map((item, index) => {
                            return (
                                <div className="flex-box" key={index}>
                                    <figcaption>
                                        <h3>{item.title}</h3>
                                        <p>{item.desc}</p>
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
        </>
    )
}

export default EkagraSecA