import React from 'react'
import MainTemplate from '@/components/frontendcomponents/templates/MainTemplate'
import NotFoundPage from '@/components/frontendcomponents/pages/NotFoundPage'

export default function NotFound() {
    return (
        <MainTemplate headerFixed={true}>
            <NotFoundPage />
        </MainTemplate>
    )
}
