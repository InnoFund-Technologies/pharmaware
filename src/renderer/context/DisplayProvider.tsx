import React from 'react';

interface ContextTypeVars {
    show?: string;
    open?: boolean;
    data?: unknown;
}

interface Modal {
    show?: string;
    open?: boolean;
    data?: unknown;
}

interface ContextTypeFC {
    handleModal: (params: null | Modal) => void;
}

const initialState = {
    show: '',
    open: false,
    data: {},
};

const DisplayContext = React.createContext<ContextTypeVars & ContextTypeFC>(
    {...initialState, handleModal: () => null,}
);

export const useDisplay = () => {
    return React.useContext(DisplayContext);
};

export default function PrefsProvider({
                                          children,
                                      }: {
    children: React.ReactNode;
}) {
    const [value, setValue] = React.useState<ContextTypeVars>(initialState);

    const handleModal = (params: null | Modal) => {
        if (params) {
            setValue(params);
        } else {
            setValue(initialState);
        }
    };

    const newValue = {
        ...value,
        handleModal,
    };

    return (
        <DisplayContext.Provider value={newValue}>
            {children}
        </DisplayContext.Provider>
    );
}
