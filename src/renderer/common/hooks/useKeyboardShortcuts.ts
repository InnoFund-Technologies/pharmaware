import {useEffect, useCallback} from 'react';

type KeyboardShortcut = {
    key: string;
    action: () => void;
};

const useKeyboardShortcuts = (shortcuts: KeyboardShortcut[]) => {
    const handleKeyDown = useCallback(
        (event: KeyboardEvent) => {
            const {key} = event;
            const matchedShortcut = shortcuts.find(shortcut => shortcut.key === key);
            if (matchedShortcut) {
                matchedShortcut.action();
            }
        },
        [shortcuts]
    );

    useEffect(() => {
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [handleKeyDown]);
};

export default useKeyboardShortcuts;
