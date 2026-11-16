import React from 'react'
import MainTemplate from '@/components/frontendcomponents/templates/MainTemplate'

const MainLayout = ({ children }) => {
    return (
        <MainTemplate>
            {children}
        </MainTemplate>
    )
}

export default MainLayout
