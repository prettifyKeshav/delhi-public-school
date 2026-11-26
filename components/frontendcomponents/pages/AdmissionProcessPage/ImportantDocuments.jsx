import React from 'react';

const documentsList = [
    "Please note that all the uploaded documents must be clear, readable scanned copies of the originals.",
    "The name and details of the student and parents on the form must match those on the identity proofs and supporting documents.",
    "The photographs should not be more than six months old and should have been clicked against a white background.",
    "Two passport-size photographs of the child.",
    "Two passport-size photographs of the father and mother each.",
    "Copy of the child's Birth Certificate, Passport, and/or Aadhar card.",
    "Proof of all Medical History (Immunization record)",
    "Proof of Residence (Aadhar Card/Electricity bill/ Lease or sale deed/Postpaid mobile bill/passport/bank statement)",
    "Transfer certificate if applicable.",
    "Photo ID proof of Mother, Father, and Guardians (if applicable)",
    "Two passport-size photographs and photo ID proof for each of the escort card nominees.",
    "Custody document/ divorce papers and custody document/ letter of consent/ Letter of adoption/ death certificate of spouse/ surrogacy document (If applicable)",
    "Assessment report in case of SEN child (If applicable)",
];

const ImportantDocuments = () => {
    return (
        <section>
            <div className="important-documents">
                <div className="container">
                    <div className="heading">
                        <h2>Important Documents</h2>
                    </div>

                    <div className="documents-table">
                        {documentsList.map((text, idx) => (
                            <div key={idx} className="document-row">
                                <span className="check-icon" aria-hidden="true">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                        <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                </span>
                                <p>{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ImportantDocuments;
