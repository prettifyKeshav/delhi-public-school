import React from 'react'

const MapSec = () => {
    return (
        <>
            <section>
                <div className="map-sec">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3510.4135614880843!2d77.02410507459331!3d28.37657439565999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d23a56fd54e15%3A0x8d41995eb8d10cf2!2sDelhi%20Public%20School%20SPR%20Sector%2070A%20Gurugram!5e0!3m2!1sen!2sin!4v1795415399779!5m2!1sen!2sin"
                        width="100%"
                        height="450"
                        className="rounded-lg"
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        style={{ filter: "grayscale(100%)", border: "0" }}
                    />
                </div>
            </section>
        </>
    )
}

export default MapSec