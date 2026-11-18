import React from 'react'
import CustomButton from '../../atoms/CustomButton'

const LearningJourney = () => {
    return (
        <>
        <section>
            <div className="learning-journey-sec">
                <div className="container">
                    <div className="heading">
                        <h2>The Learning Journey</h2>
                        <p>Every Child Grows Through a Journey.</p>
                    </div>

                    <CustomButton text="Our Curriculum Pedagogy" urlLink="/"  className="primary-btn" />
                </div>
            </div>
        </section>
        </>
    )
}

export default LearningJourney