import React from 'react'
import Image from 'next/image'

const DpsBottomSec = () => {
    return (
        <>
            <section>
                <div className="dps-bottom-sec">
                    <div className="banner">
                        <Image src="/assets/images/home/dps-vector.png" className='bg-img' width={1693} height={929} alt="ico"></Image>
                        <figure>
                            <Image src="/assets/images/home/kids-running.png" width={513} height={481} alt="ico"></Image>
                        </figure>
                    </div>
                </div>
            </section>
        </>
    )
}

export default DpsBottomSec