import * as React from 'react';
import {Grid, Box} from '@mui/material';
import QuoteInput from './QuoteInput';
import DrugSearch from './DrugSearch';
import DosageInput from './DosageInput';
import {useAppSelector} from "@renderer/util/reduxHooks";
import {IDrug, IDrugDirections} from "../../interface";
import {useAction} from "@renderer/util/hooks";
import {useMoneyFormatter} from "@renderer/context/UtilityProvider";
import {grey} from "@mui/material/colors";

interface InputElem {
    id: keyof IDrug;
    type: string;
    name: string;
    label: string;
    xs: number;
}

const inputElems: readonly InputElem[] = [
    {
        id: 'quantity',
        type: 'number',
        name: 'quantity',
        label: 'Quantity',
        xs: 3,
    },
    {
        id: 'sellPrice',
        type: 'text',
        name: 'sellPrice',
        label: 'Price',
        xs: 3,
    },
    {
        id: 'repeats',
        type: 'number',
        name: 'repeats',
        label: 'Repeats',
        xs: 2,
    },
    {
        id: 'strength',
        type: 'text',
        name: 'str',
        label: 'Strength',
        xs: 3,
    },
    {
        id: 'form',
        type: 'text',
        name: 'form',
        label: 'Form',
        xs: 2,
    },
    {
        id: 'shortfall',
        type: 'text',
        name: 'shortfall',
        label: 'Shortfall',
        xs: 2,
    },
    {
        id: 'daysSupply',
        type: 'number',
        name: 'suppQty',
        label: 'Days Supply',
        xs: 3,
    },
];

const handleKeyDown = (event: React.KeyboardEvent): void => {
    // eslint-disable-next-line no-console
    console.log('Keypress :', event.key);
};

const DrugDetails = () => {
    const {drug, directions} = useAppSelector((state) => state);
    const [value, setValue] = React.useState<IDrug>(drug);
    const [inputValue, setInputValue] = React.useState('');
    const {setDrug} = useAction();
    const {formatAsMoney} = useMoneyFormatter()

    const getDosageStatement = (dsgInitials: string): string => {
        if (dsgInitials) {
            return dsgInitials
                .split(' ')
                .reduce(
                    (indexesArray: (string | number)[], val: keyof IDrugDirections) => {
                        if (directions[val] === undefined) {
                            indexesArray.push(val);
                        } else {
                            indexesArray.push(directions[val]);
                        }
                        return indexesArray;
                    },
                    []
                )
                .join(' ');
        }
        return '';
    }


    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        console.log('submitted');
    }

    const getValue = (id: keyof IDrug) => {
        if (value[id] === 0) {
            return ''
        } else {
            return value[id]
        }
    }

    return (
        <Box component="form" noValidate onSubmit={handleSubmit}>
            <Grid container spacing={1}>
                <Grid item xs={6}>
                    <DrugSearch
                        value={value}
                        setValue={setValue}
                        inputValue={inputValue}
                        getDosageStatement={getDosageStatement}
                        setInputValue={setInputValue}/>
                </Grid>
                {inputElems.map((element) => (
                    <Grid item xs={element.xs} key={element.id}>
                        <QuoteInput
                            id={element.id}
                            onChange={(event) => {
                                if (element.id === 'sellPrice') {
                                    setValue({...value, [element.id]: +formatAsMoney(+event.target.value)})
                                } else {
                                    setValue({...value, [element.id]: event.target.value})
                                }
                            }}
                            value={getValue(element.id)}
                            onKeyDown={handleKeyDown}
                            label={element.label}
                            type={element.type}
                        />
                    </Grid>
                ))}

                <Grid item xs={12}>
                    <Grid container spacing={1}>
                        <Grid item xs={12}>
                            <Box
                                sx={{
                                    borderRadius: 2,
                                    lineHeight: '1.5',
                                    cursor: 'text',
                                    height: ({spacing}) => spacing(4.5),
                                    backgroundColor: ({palette}) =>
                                        palette.mode === 'light' ? grey[300] : 'rgb(0 0 0 / 26%)',
                                    padding: '0.375rem 0.75rem',
                                }}>
                                {value.dosageStatement}
                            </Box>
                        </Grid>
                        <Grid item xs={12}>
                            <DosageInput
                                getDosageStatement={getDosageStatement}
                                setValue={setValue}
                                value={value}/>
                        </Grid>
                    </Grid>
                </Grid>
            </Grid>
        </Box>
    );
};

export default DrugDetails;
