import React from 'react'
import MainTemplate from '@/components/frontendcomponents/templates/MainTemplate'
import LenisProvider from '@/components/frontendcomponents/providers/LenisProvider'

const MainLayout = ({ children }) => {
    return (
        <LenisProvider>
            <MainTemplate>
                {children}
            </MainTemplate>
        </LenisProvider>
    )
}

export default MainLayout
