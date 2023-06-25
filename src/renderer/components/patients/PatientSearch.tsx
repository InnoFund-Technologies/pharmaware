import React from 'react';
import Autocomplete, {createFilterOptions} from '@mui/material/Autocomplete';
import {Divider, inputBaseClasses, TextField, textFieldClasses, Typography} from '@mui/material';
import {Box} from '@mui/system';
import {IPatient} from "../../interface";
import {patientState} from "../../redux/patient";
import {useAppSelector} from "../../util/reduxHooks";

interface PatientSearchProps {
    handleSelected: (selectedValue: IPatient) => void;
    noAddNew: boolean;
}

const filter = createFilterOptions<IPatient>({
    matchFrom: 'any',
    stringify: (option) => JSON.stringify(option),
    limit: 4,
    ignoreAccents: true,
    ignoreCase: true,
});

const PatientSearch = (props: PatientSearchProps) => {
    const {handleSelected, noAddNew, ...other} = props;
    const patients = useAppSelector((state) => state.patients);
    const [value, setValue] = React.useState(null);

    const renderOption = (
        props: React.HTMLAttributes<HTMLLIElement>,
        {
            id,
            name,
            gender,
            address
        }: Partial<IPatient>) => (
        <Box {...props} component="li" key={id}>
            <Box>
                <Box sx={{display: 'flex', textTransform: 'capitalize'}}>
                    <Typography component="div" sx={{minWidth: {xs: 200}}}>
                        {name}
                    </Typography>
                    <Divider
                        flexItem
                        orientation="vertical"
                        sx={{
                            margin: '0 16px',
                            height: 26,
                            display: name === '' ? 'none' : 'flex',
                        }}
                    />
                    <Typography color="text.secondary">{gender}</Typography>
                </Box>
                <Typography component="address" color="text.secondary" variant="body2">
                    {`${address.house} ${address.city}`}
                </Typography>
            </Box>
        </Box>
    );
    return (
        <Box sx={{position: 'relative', width: '100%'}}>
            <Autocomplete
                value={value}
                options={patients}
                fullWidth
                onChange={(_event, newValue) => {
                    if (typeof newValue === 'string') {
                        setValue({name: newValue});
                        handleSelected({...patientState, name: newValue});
                    } else if (newValue && newValue.inputValue) {
                        // Create a new value from the user input
                        setValue({
                            name: newValue.inputValue,
                        });
                    } else {
                        setValue(newValue);
                        handleSelected(newValue);
                    }
                }}
                filterOptions={(options, params) => {
                    const filtered = filter(options, params);
                    if (params.inputValue !== '' && !noAddNew) {
                        filtered.push({
                            ...patientState,
                            id: params.inputValue,
                            name: `Add "${params.inputValue}"`,
                        });
                    }
                    return filtered;
                }}
                autoHighlight
                clearOnEscape
                getOptionLabel={(n) => n.name}
                renderOption={renderOption}
                forcePopupIcon={false}
                renderInput={(params) => {
                    const newParams = {
                        ...params,
                        sx: {
                            [`& .${inputBaseClasses.root}`]: {
                                borderRadius: 4,
                                pl: 2
                            }
                        },
                        inputProps: {
                            ...params.inputProps,
                            sx: {
                                textTransform: 'capitalize',
                            },
                            placeholder: 'Search New Patient',
                            ...other,
                        },
                    };
                    return <TextField {...newParams} variant="outlined"/>;
                }}
            />
        </Box>
    );
};

PatientSearch.defaultProps = {
    noAddNew: false,
};

export default PatientSearch;
