import { create } from 'zustand';

export const useModalStore = create((set) => {
    const closeAll = () =>
        set({
            isHamOpen: false,
            isVideoOpen: false,
            isSafetyOpen: false,
        });

    return {
        isHamOpen: false,
        isVideoOpen: false,

        openHam: () => {
            closeAll();
            set({ isHamOpen: true });
        },
        closeHam: () => set({ isHamOpen: false }),


        openVideo: () => {
            closeAll();
            set({ isVideoOpen: true });
        },
        closeVideo: () => set({ isVideoOpen: false }),

        openSafety: (data) => {
            closeAll();
            set({ isSafetyOpen: true, safetyData: data });
        },
        closeSafety: () => set({ isSafetyOpen: false }),

        closeAll,
    };
});