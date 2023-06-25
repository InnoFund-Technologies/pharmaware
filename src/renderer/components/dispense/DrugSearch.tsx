import Autocomplete, {createFilterOptions} from '@mui/material/Autocomplete';
import {Box, Divider, styled, TextField, Typography} from '@mui/material';
import {grey} from '@mui/material/colors';
import {useAppSelector} from '../../util/reduxHooks';
import {useParams} from 'react-router-dom';
import {useDispense} from '../../context/DispenseProvider';
import {IDrug} from "../../interface";

const Search = styled(Autocomplete)(({theme}) => ({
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

const Label = styled('label')(({theme}) => ({
    margin: 0,
    height: theme.spacing(4.5),
    whiteSpace: 'nowrap',
    padding: '0.375rem 0.75rem',
    userSelect: 'none',
    flex: 1,
    backgroundColor:
        theme.palette.mode === 'light' ? grey[200] : 'rgb(0 0 0 / 26%)',
}));

export default function DrugSearch() {
    const drugs: readonly IDrug[] = useAppSelector((state) => state.drugs);
    const {drugID} = useParams<{ drugID: string }>();
    const {setFieldValues, addToRefs} = useDispense();
    const {dispenseDrug} = useAppSelector((state) => state.dispense);

    const filterOptions = createFilterOptions({
        matchFrom: 'any',
        stringify: (option: IDrug) => JSON.stringify(option),
        limit: 4,
        ignoreCase: true,
    });

    const handleChange = (_event: unknown, newValue: IDrug) => {
        if (newValue !== null) {
            setFieldValues(newValue);
        } else {
            setFieldValues(newValue);
        }
    };

    return (
        <Box
            sx={{
                borderRadius: 1,
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'flex-start',
            }}
        >
            <Label htmlFor="tradeName">Product</Label>
            <Divider orientation="vertical" flexItem sx={{height: 36}}/>
            <Search
                id="tradeName"
                freeSolo
                placeholder="Search dispenseDrug..."
                options={drugs}
                autoComplete
                autoHighlight
                value={dispenseDrug}
                inputValue={dispenseDrug.tradeName}
                filterOptions={filterOptions}
                onChange={handleChange}
                onInputChange={(_event: unknown, newInputValue: string) => {
                    setFieldValues({...dispenseDrug, tradeName: newInputValue});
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
                        margin="none"
                        inputRef={addToRefs}
                        {...(drugID === 'drug' ? {autoFocus: true} : {})}
                        variant="standard"
                        InputProps={{...params.InputProps, disableUnderline: true}}
                    />
                )}
            />
        </Box>
    );
}
