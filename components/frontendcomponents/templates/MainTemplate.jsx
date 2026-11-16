import React from 'react'
import Header from '../organisms/Modal/Header'
import Footer from '../organisms/Modal/Footer'

const MainTemplate = ({ children }) => {
    return (
        <>
            <Header />
                {children}
            <Footer />
        </>
    )
}

export default MainTemplate