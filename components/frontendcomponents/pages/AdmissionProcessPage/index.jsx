import React from 'react'
import CommenHero from '../../molecules/CommenHero'
import AdmissionUpdates from './AdmissionUpdates'
import "@/uploads/styles/admission-process/admission-process.css"
import AdmissionRegistrationGuidelines from './AdmissionRegistrationGuidelines'
import ImportantDocuments from './ImportantDocuments'
import AgeCriteria from './AgeCriteria'

const AdmissionProcessPage = () => {
    return (
        <>
            <CommenHero
                title="Admission Process"
                description="The admission process at DPS SPR shall be age-appropriate and shall vary according to the grade for which admission is sought."
                bgVideo="/assets/video/admission-process-banner.mp4"
                videoPoster="/assets/video/postar/admission-process-poster.png"
            />
            <AdmissionUpdates />
            <AdmissionRegistrationGuidelines />
            <ImportantDocuments />
            <AgeCriteria />
        </>
    )
}

export default AdmissionProcessPage