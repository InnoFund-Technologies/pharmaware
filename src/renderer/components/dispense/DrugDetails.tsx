import * as React from 'react';
import {Grid, Box} from '@mui/material';
import QuoteInput from './QuoteInput';
import DrugSearch from './DrugSearch';
import DosageInputElement from './DosageInputElement';
import {useAppSelector} from "../../util/reduxHooks";
import {IDrug} from "../../interface";
import {useDispense} from "../../context/DispenseProvider";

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
        name: 'qty',
        label: 'Qty',
        xs: 2,
    },
    {
        id: 'sellPrice',
        type: 'text',
        name: 'sellPrice',
        label: 'Price',
        xs: 2,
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
        xs: 3,
    },
    {
        id: 'shortfall',
        type: 'text',
        name: 'shortfall',
        label: 'Shortfall',
        xs: 3,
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
    const dispense = useAppSelector((state) => state.dispense);
    const {dosage} = useDispense();

    const drug = dispense.dispenseDrug;

    const handleChange = (
        event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        console.log(event);
    };

    const handleSubmit = () => {
        console.log('submitted');
    }

    return (
        <Box component="form" noValidate onSubmit={handleSubmit} pb={2} mt={2}>
            <Grid container spacing={1}>
                <Grid item xs={6}>
                    <DrugSearch/>
                </Grid>
                {inputElems.map((element) => (
                    <Grid item xs={element.xs} key={element.id}>
                        <QuoteInput
                            id={element.id}
                            onChange={handleChange}
                            value={drug[element.id] === 0 ? '' : drug[element.id]}
                            onKeyDown={handleKeyDown}
                            label={element.label}
                            type={element.type}
                        />
                    </Grid>
                ))}

                <Grid item xs={12}>
                    <Grid container spacing={1}>
                        <Grid item xs={12}>
                            <QuoteInput
                                value={dosage.dosageStatement}
                                // onChange={handleOverride}
                                onKeyDown={handleKeyDown}
                                name="dosageStatement"
                                id="dosageStatement"
                                fullWidth
                                required
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <DosageInputElement/>
                        </Grid>
                    </Grid>
                </Grid>
            </Grid>
        </Box>
    );
};

export default DrugDetails;
