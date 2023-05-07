import React from 'react';

interface ContextTypeVars {
  dense: boolean;
  colorMode: string;
  textCase: string;
}

interface ContextTypeFC {
  handleColorMode: (mode: string) => void;
  handleChangeDense: (event: React.ChangeEvent<HTMLInputElement>) => void;
  handleTextCase: (dense: string) => void;
}

const initialState = {
  dense: true,
  colorMode: 'system',
  textCase: 'initial',
  handleColorMode: () => null,
  handleChangeDense: () => null,
  handleTextCase: () => null,
};

const PrefsContext = React.createContext<ContextTypeVars & ContextTypeFC>(
  initialState
);

export const usePrefs = () => {
  return React.useContext(PrefsContext);
};

export default function PrefsProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [value, setValue] = React.useState<ContextTypeVars>(initialState);

  const handleChangeDense = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValue((prev) => ({ ...prev, dense: event.target.checked }));
  };

  const handleColorMode = (colorMode: string) => {
    setValue((prev) => ({ ...prev, colorMode }));
    window.electron.ipcRenderer.sendMessage('set-themeMode', colorMode);
  };

  const handleTextCase = (textCase: string) => {
    setValue((prev) => ({ ...prev, textCase }));
  };

  const newValue = {
    ...value,
    handleChangeDense,
    handleColorMode,
    handleTextCase,
  };

  return (
    <PrefsContext.Provider value={newValue}>{children}</PrefsContext.Provider>
  );
}
