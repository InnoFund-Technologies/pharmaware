import React, {useContext, useState} from "react";
import Intl from "intl";

type Order = 'asc' | 'desc';

const Utility = React.createContext<{
    locale: string;
    numberFormat?: Intl.NumberFormat;
    textFormat?: Intl.DateTimeFormat;
    handleLocaleChange: (newLocale: string) => void;
    handleNumberFormatChange: (newNumberFormat: Intl.NumberFormat) => void;
    handleTextFormatChange: (newTextFormat: Intl.DateTimeFormat) => void;
    subtractDates: (from: Date, to?: Date) => string;
    handleColorMode: (mode: string) => void;
    formatAsMoney: (mode: number) => string;
    handleChangeDense: (event: React.ChangeEvent<HTMLInputElement>) => void;
    handleTextCase: (dense: string) => void;
    stableSort: <T>(array: readonly T[], order: Order, orderBy: keyof T) => T[],
    preferences: {
        dense: boolean;
        colorMode: string;
        textCase: string;
    }
}>({
    locale: 'en-US',
    numberFormat: null,
    textFormat: null,
    subtractDates: () => null,
    handleLocaleChange: () => null,
    formatAsMoney: () => null,
    handleNumberFormatChange: () => null,
    handleTextFormatChange: () => null,
    stableSort: () => null,
    handleColorMode: () => null,
    handleChangeDense: () => null,
    handleTextCase: () => null,
    /**
     * System preferences
     */
    preferences: {
        dense: false,
        colorMode: 'system',
        textCase: 'initial',
    }
});

function UtilityProvider(props: {
    locale?: string;
    numberFormat?: Intl.NumberFormat;
    textFormat?: Intl.DateTimeFormat;
    children: React.ReactNode;
}) {
    const [locale, setLocale] = useState(props?.locale ?? "en-US");
    const [numberFormat, setNumberFormat] = useState(props?.numberFormat ?? null);
    const [textFormat, setTextFormat] = useState(props?.textFormat ?? null);
    const [preferences, setPreferences] = useState({
        dense: false,
        colorMode: 'system',
        textCase: 'initial',
    });

    const formatAsMoney = (value: number) => {
        const rounded = Math.round(value * 2) / 2;
        return numberFormat.format(rounded);
    }

    const handleLocaleChange = (newLocale: string) => {
        setLocale(newLocale);
        setNumberFormat(null);
        setTextFormat(null);
    };

    const handleNumberFormatChange = (newNumberFormat: Intl.NumberFormat) => {
        setNumberFormat(newNumberFormat);
    };

    const handleTextFormatChange = (newTextFormat: Intl.DateTimeFormat) => {
        setTextFormat(newTextFormat);
    };

    const subtractDates = (from: Date, to = new Date()) => {
        const differenceInMilliseconds = to.getTime() - from.getTime();
        const differenceInDays = Math.floor(differenceInMilliseconds / (1000 * 60 * 60 * 24));

        if (differenceInDays < 1) {
            return "less than 1 day";
        } else if (differenceInDays < 30) {
            return differenceInDays + (differenceInDays === 1 ? " day" : " days");
        } else if (differenceInDays < 365) {
            const ageInMonths = Math.floor(differenceInDays / 30);
            return ageInMonths + (ageInMonths === 1 ? " month" : " months");
        } else {
            const ageInYears = Math.floor(differenceInDays / 365);
            const remainingMonths = Math.floor((differenceInDays % 365) / 30);
            let output = ageInYears + (ageInYears === 1 ? " year" : " years");

            if (remainingMonths > 0 && ageInYears < 15) {
                output += " " + remainingMonths + (remainingMonths === 1 ? " month" : " months");
            }
            return output;
        }

    }

    function stableSort<T>(array: readonly T[], order: Order, orderBy: keyof T) {
        function descendingComparator<T>(a: T, b: T, orderBy: keyof T) {
            if (b[orderBy] < a[orderBy]) {
                return -1;
            }
            if (b[orderBy] > a[orderBy]) {
                return 1;
            }
            return 0;
        }


        function getComparator<Key extends keyof T>(
            compOrder: Order,
            compOrderBy: Key
        ): (a: T, b: T) => number {
            return compOrder === 'desc'
                ? (a, b) => descendingComparator(a, b, compOrderBy)
                : (a, b) => -descendingComparator(a, b, compOrderBy);
        }

        const comparator = getComparator(order, orderBy)

        const stabilizedThis = array.map((el, index) => [el, index] as [T, number]);
        stabilizedThis.sort((a, b) => {
            const order = comparator(a[0], b[0]);
            if (order !== 0) {
                return order;
            }
            return a[1] - b[1];
        });
        return stabilizedThis.map((el) => el[0]);
    }

    // Preferences
    const handleChangeDense = (event: React.ChangeEvent<HTMLInputElement>) => {
        setPreferences((prevState) => ({...prevState, dense: event.target.checked}));
    };

    const handleColorMode = (colorMode: string) => {
        setPreferences((prevState) => ({...prevState, colorMode}));
        // window.electron.sendMessage('set-themeMode', colorMode);
    };

    const handleTextCase = (textCase: string) => {
        setPreferences((prevState) => ({...prevState, textCase}));
    };


    return (
        <Utility.Provider
            value={{
                locale,
                numberFormat,
                textFormat,
                preferences,
                formatAsMoney,
                handleLocaleChange,
                handleNumberFormatChange,
                handleTextFormatChange,
                subtractDates,
                stableSort,
                handleChangeDense,
                handleColorMode,
                handleTextCase,
            }}
        >
            {props.children}
        </Utility.Provider>
    );
}

export const useMoneyFormatter = () => {
    const {
        locale,
        numberFormat,
        textFormat,
        handleLocaleChange,
        handleNumberFormatChange,
        formatAsMoney,
        handleTextFormatChange
    } = useContext(Utility);

    return {
        locale,
        numberFormat,
        textFormat,
        formatAsMoney,
        handleLocaleChange,
        handleNumberFormatChange,
        handleTextFormatChange,
    };
}

export const useDateFormatter = () => {
    const {
        textFormat,
        subtractDates,
        handleTextFormatChange
    } = useContext(Utility);

    return {
        textFormat,
        /**
         * This function calculates the difference between two dates and gives the time difference in years, months or days.
         * @param from starting date
         * @param to end date
         */
        subtractDates,
        handleTextFormatChange,
    };
}

export const useStableSort = () => {
    const {stableSort} = useContext(Utility)

    return {
        /**
         * Sorts an array of objects
         * @param order either 'asc' or 'desc'
         * @param orderBy any key of the Object
         */
        stableSort
    }
}

export const usePreferences = () => {
    const {preferences, handleColorMode, handleTextCase, handleChangeDense} = React.useContext(Utility);

    return {...preferences, handleColorMode, handleTextCase, handleChangeDense}
};

export default UtilityProvider
