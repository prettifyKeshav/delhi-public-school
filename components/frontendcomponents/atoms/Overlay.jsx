'use client';

import { useEffect } from 'react';
import { useModalStore } from '@/store/modelStore';

export default function Overlay() {
    const isVideoOpen = useModalStore((state) => state.isVideoOpen);
    const closeAll = useModalStore((state) => state.closeAll);

    const isAnyOpen = isVideoOpen;

    useEffect(() => {
        if (isAnyOpen) {
            document.body.classList.add('overflow-hidden');
        } else {
            document.body.classList.remove('overflow-hidden');
        }

        return () => document.body.classList.remove('overflow-hidden');
    }, [isAnyOpen]);

    return (
        <div
            className={`overlay ${isAnyOpen ? 'is-open' : ''}`}
            onClick={closeAll}
        />
    );
}