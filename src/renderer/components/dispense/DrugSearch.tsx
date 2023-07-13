import React from "react";
import Autocomplete, {createFilterOptions} from '@mui/material/Autocomplete';
import {Box, Divider, styled, TextField, Typography} from '@mui/material';
import {grey} from '@mui/material/colors';
import {useAppSelector} from '../../util/reduxHooks';
import {useParams} from 'react-router-dom';
import {IDrug} from "@renderer/interface";
import {drugState} from "@renderer/redux/drugSlice";

const Search = styled(Autocomplete)(({theme}) => ({
    borderRadius: '0 0.5rem 0.5rem 0',
    backgroundColor:
        theme.palette.mode === 'light' ? grey[200] : 'rgb(0 0 0 / 26%)',
    paddingRight: 8,
    flex: '100%',
    popupIndicator: {
        display: 'none',
    },
    input: {
        display: 'block',
        height: '1.5rem',
        padding: '0.375rem 0 0.375rem 0.75rem !important',
        fontSize: ' 1rem',
        lineHeight: ' 1.5',
        color: 'inherit',
        backgroundClip: 'padding-box',
        position: 'relative',
    },
}));

const Label = styled('label', {
    shouldForwardProp: (prop) => prop !== 'focus',
})<{ focus: boolean; htmlFor?: string }>(({theme, focus}) => {
    const bgColor = () => {
        if (theme.palette.mode === 'light') {
            return grey[300];
        }
        return focus ? 'rgb(50 50 50)' : 'rgb(0 0 0 / 26%)';
    }
    return {
        margin: 0,
        height: theme.spacing(4.5),
        whiteSpace: 'nowrap',
        padding: '0.375rem 0.75rem',
        userSelect: 'none',
        borderRadius: '0.5rem 0 0 0.5rem',
        flex: 1,
        backgroundColor: bgColor()
    }
});

interface DrugSearchProps {
    value: IDrug;
    inputValue: string;
    setValue: React.Dispatch<React.SetStateAction<IDrug>>;
    setInputValue: React.Dispatch<React.SetStateAction<string>>;
    getDosageStatement: (dsgInitials: string) => string
}

export default function DrugSearch({value, inputValue, setValue, setInputValue, getDosageStatement}: DrugSearchProps) {
    const {drugs} = useAppSelector((state) => state);
    const {drugID} = useParams<{ drugID: string }>();
    const [isFocused, setIsFocused] = React.useState(false);

    const filterOptions = createFilterOptions({
        matchFrom: 'any',
        stringify: (option: IDrug) => JSON.stringify(option),
        limit: 4,
        ignoreCase: true,
    });

    return (
        <Box
            sx={{
                borderRadius: 1,
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'flex-start',
            }}
        >
            <Label htmlFor="tradeName" focus={isFocused}>Product</Label>
            <Divider orientation="vertical" flexItem sx={{height: 36, borderColor: 'rgb(255 255 255 / 1%)'}}/>
            <Search
                id="tradeName"
                freeSolo
                placeholder="Search dispenseDrug..."
                options={drugs}
                autoComplete
                autoHighlight
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                value={value}
                inputValue={inputValue}
                filterOptions={filterOptions}
                onChange={(event: unknown, newValue: IDrug | string) => {
                    if (typeof newValue === 'string') {
                        setValue({
                            ...drugState,
                            tradeName: newValue,
                        });
                    } else if (newValue === null) {
                        setValue(drugState);
                    } else {
                        setValue({
                            ...newValue,
                            dosageStatement: getDosageStatement(newValue.dosageInitials)
                        } as IDrug);
                    }
                }}
                onInputChange={(event, newInputValue) => {
                    setInputValue(newInputValue);
                }}
                clearOnEscape
                getOptionLabel={(option: IDrug) =>
                    typeof option === 'string' ? option : option.tradeName
                }
                renderOption={(renderProps, option: IDrug) => (
                    <Box
                        {...renderProps}
                        component="li"
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            textTransform: 'capitalize',
                        }}
                        key={renderProps.id}
                    >
                        <Box display="flex">
                            <Box display="flex" whiteSpace="nowrap" alignItems="center">
                                <Typography component="small" color="text.secondary">
                                    {option.form}
                                </Typography>
                                &nbsp;
                                <Typography variant="caption" color="text.secondary">
                                    {option.strength}
                                </Typography>
                            </Box>
                            <Divider flexItem orientation="vertical" sx={{mx: 1}}/>
                            &nbsp;
                            <Typography sx={{width: {xs: 300, lg: 460}}} noWrap>
                                {option.tradeName}
                            </Typography>
                        </Box>
                    </Box>
                )}
                renderInput={(params) => (
                    <TextField
                        {...params}
                        // sx={{}}
                        margin="none"
                        {...(drugID === 'drug' ? {autoFocus: true} : {})}
                        variant="standard"
                        InputProps={{...params.InputProps, disableUnderline: true}}
                    />
                )}
            />
        </Box>
    );
}
