import React from 'react'
import "@/uploads/styles/fee-structure/fee-structure.css"

const FeeStructurePage = () => {
    return (
        <section>
            <div className="fee-structure">
                <div className="container">
                    <div className="heading">
                        <h2>Fees Structure</h2>
                        <p>Pre Nursery to Grade VII</p>
                    </div>

                    {/* 1. One Time Charges */}
                    <div className="table-wrapper">
                        <div className="head">
                            <h4>One Time Charges <span>(payable once)</span></h4>
                        </div>
                        <div className="fee-table-box">
                            <table className="fee-table">
                                <thead>
                                    <tr>
                                        <th>Particulars</th>
                                        <th>When Payable</th>
                                        <th>Amount (₹)</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td><strong>Registration Fee</strong></td>
                                        <td>With the registration form</td>
                                        <td className="amount">1,500</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Admission Fee</strong></td>
                                        <td>On confirmation of admission</td>
                                        <td className="amount">75,000</td>
                                    </tr>
                                    <tr>
                                        <td>
                                            <strong>Security Deposit</strong>
                                            <small>(Refundable)</small>
                                        </td>
                                        <td>On confirmation of admission</td>
                                        <td className="amount">25,000</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* 2. Composite Fee */}
                    <div className="table-wrapper">
                        <div className="head">
                            <h4>Composite Fee <span>(one consolidated fee, payable quarterly)</span></h4>
                        </div>
                        <div className="fee-table-box">
                            <table className="fee-table">
                                <thead>
                                    <tr>
                                        <th>Grade</th>
                                        <th>Per Month (₹)</th>
                                        <th>Payable Quarterly (₹)</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td><strong>Pre Nursery to Grade V</strong></td>
                                        <td className="amount">18,700</td>
                                        <td className="amount">55,800</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Grade VI to Grade VII</strong></td>
                                        <td className="amount">19,700</td>
                                        <td className="amount">59,100</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* 3. Optional Services */}
                    <div className="table-wrapper">
                        <div className="head">
                            <h4>Optional Services</h4>
                        </div>

                        <div className="optional-grid">
                            {/* C1 - Meals */}
                            <div className="optional-col">
                                <div className="sub-head">
                                    <h5>C1 - Meals</h5>
                                    <span>(Payable for 11 months, paid quarterly)</span>
                                </div>
                                <div className="fee-table-box">
                                    <table className="fee-table">
                                        <thead>
                                            <tr>
                                                <th>Grade</th>
                                                <th>Per Month (₹)</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td>
                                                    <strong>Pre Nursery to UKG</strong>
                                                    <small>(One meal)</small>
                                                </td>
                                                <td className="amount">1,900</td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    <strong>Grade I to Grade VII</strong>
                                                    <small>(Breakfast &amp; Lunch)</small>
                                                </td>
                                                <td className="amount">2,800</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            {/* C2 - Day care & extended care */}
                            <div className="optional-col">
                                <div className="sub-head">
                                    <h5>C2 - Day care &amp; extended care</h5>
                                </div>
                                <div className="fee-table-box">
                                    <table className="fee-table">
                                        <thead>
                                            <tr>
                                                <th>Facility</th>
                                                <th>Monthly (₹)</th>
                                                <th>Quarterly (₹)</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td>
                                                    <strong>Extended Care</strong>
                                                    <small>(2.00 pm to 4.30 pm - snacks included)</small>
                                                </td>
                                                <td className="amount">3,500</td>
                                                <td className="amount">10,500</td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    <strong>Full Day Care</strong>
                                                    <small>(School hours to 6.30 PM - snack &amp; lunch included)</small>
                                                </td>
                                                <td className="amount">7,500</td>
                                                <td className="amount">22,500</td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    <strong>Flexi Day Care</strong>
                                                    <small>(Per day, on prior intimation, subject to seats)</small>
                                                </td>
                                                <td className="amount">—</td>
                                                <td className="amount">750 per day</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>

                        {/* C3 - School Transport */}
                        <div className="transport-block">
                            <div className="sub-head">
                                <h5>C3 - School Transport</h5>
                                <span>(air-conditioned buses, GPS-tracked, CCTV-monitored with attendant on every route)</span>
                            </div>
                            <div className="fee-table-box">
                                <table className="fee-table">
                                    <thead>
                                        <tr>
                                            <th>Slab</th>
                                            <th>Road Distance from School</th>
                                            <th>Per Month (₹)</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td><strong>I</strong></td>
                                            <td>Up to 2.5 km</td>
                                            <td className="amount">3,800</td>
                                        </tr>
                                        <tr>
                                            <td><strong>II</strong></td>
                                            <td>Above 2.5 km and up to 5 km</td>
                                            <td className="amount">4,500</td>
                                        </tr>
                                        <tr>
                                            <td><strong>III</strong></td>
                                            <td>Above 5 km and up to 10 km</td>
                                            <td className="amount">5,500</td>
                                        </tr>
                                        <tr>
                                            <td><strong>IV</strong></td>
                                            <td>Above 10 km and up to 15 km</td>
                                            <td className="amount">6,800</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default FeeStructurePage
