import React from 'react'

const ageCriteriaRows = [
    { className: 'Foundation Year', age: '3 yrs' },
    { className: 'Nursery', age: '4 yrs' },
    { className: 'Kindergarten', age: '5 yrs' },
    { className: 'Grade 1', age: '6 yrs' },
];

const AgeCriteria = () => {
    return (
        <>
            <section>
                <div className="age-criteria">
                    <div className="container">
                        <div className="heading">
                            <h2>Age Criteria</h2>
                            <p>In compliance with the New Education Policy, please find below the Age Criteria for admissions for the  Academic Year 2027-28.</p>
                        </div>

                        <div className="age-table-wrap">
                            <table className="age-table">
                                <thead>
                                    <tr>
                                        <th>Class</th>
                                        <th>Gurugram</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {ageCriteriaRows.map((row) => (
                                        <tr key={row.className}>
                                            <td>{row.className}</td>
                                            <td>{row.age}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default AgeCriteria