import React from 'react';
import Box from '@mui/material/Box';
import {grey} from '@mui/material/colors';
import {Button, Divider, styled} from '@mui/material';
import QuoteInput from './QuoteInput';
import {useDispense} from '../../context/DispenseProvider';
import {useAppSelector} from "../../util/reduxHooks";

const Label = styled('label', {
    shouldForwardProp: (prop) => prop !== 'focus',
})<{ focus: boolean }>(({theme, focus}) => {
    const bgColor = () => {
        if (theme.palette.mode === 'light') {
            return grey[300];
        }
        return focus ? 'rgb(50 50 50)' : 'rgb(0 0 0 / 26%)';
    };
    return {
        margin: 0,
        backgroundColor: bgColor(),
        height: theme.spacing(4.5),
        whiteSpace: 'nowrap',
        padding: '0.375rem 0.75rem',
        borderRadius: '0.25rem 0 0 0.25rem',
        flex: 1,
        maxWidth: 80,
    };
});

const DosageInputElement = () => {
    const {addToRefs, dosage, handleDosageChange} = useDispense();
    const [isFocused, setIsFocused] = React.useState(false);
    const dispense = useAppSelector(({dispense}) => dispense);

    return (
        <Box sx={{display: 'flex', alignItems: 'center'}}>
            <Label focus={isFocused} htmlFor="dsgInitials">
                Dosage
            </Label>
            <Divider orientation="vertical" flexItem sx={{height: 0}}/>
            <Box sx={{width: 50}}>
                <QuoteInput
                    // onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    value={dispense.dispenseDrug.dosageType}
                    id="dosageType"
                    type="text"
                    style={{
                        borderRadius: 0,
                    }}
                    inputProps={{
                        ref: addToRefs,
                        maxLength: '1',
                        style: {
                            textAlign: 'center',
                            textTransform: 'uppercase',
                        },
                    }}
                    fullWidth
                    onChange={handleDosageChange}
                    onFocus={(
                        e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement, Element>
                    ) => e.currentTarget.select()}
                />
            </Box>
            <Divider orientation="vertical" flexItem sx={{height: 0}}/>
            <Box sx={{width: '100%'}}>
                <QuoteInput
                    onFocus={() => setIsFocused(true)}
                    // onBlur={() => setIsFocused(false)}
                    id="dosageInitials"
                    value={dosage.dosageInitials}
                    inputProps={{
                        ref: addToRefs,
                    }}
                    style={{
                        borderRadius: '0 4px 4px 0',
                    }}
                    name="dosageInitials"
                    sx={{flex: '80%'}}
                    spellCheck="false"
                    fullWidth
                    onChange={handleDosageChange}
                    onBlur={handleDosageChange}
                />
            </Box>
            <Box sx={{width: 124, ml: 1}}>
                <Button
                    id="submitDrug"
                    ref={addToRefs}
                    type="submit"
                    variant="contained"
                    disableElevation
                    color="primary"
                    sx={{whiteSpace: 'nowrap'}}
                    name="submitDrug"
                >
                    Add Drug
                </Button>
            </Box>
        </Box>
    );
};

export default DosageInputElement;
