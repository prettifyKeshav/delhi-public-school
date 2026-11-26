import React from 'react'
import Header from '../organisms/Header'
import Footer from '../organisms/Footer'

const MainTemplate = ({ children, headerFixed }) => {
    return (
        <>
            <Header forceFixed={headerFixed} />
            {children}
            <Footer />
        </>
    )
}

export default MainTemplate
