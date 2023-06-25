import * as React from 'react';
import dayjs, {Dayjs} from 'dayjs';
import {LocalizationProvider} from '@mui/x-date-pickers/LocalizationProvider';
import {AdapterDayjs} from '@mui/x-date-pickers/AdapterDayjs';
import {DatePicker} from '@mui/x-date-pickers/DatePicker';

interface PWDatePickerProps {
    value: string;
    label: string;
    onChange?: (value: Dayjs) => void;
}

export default function DatePickerInput(props: PWDatePickerProps) {
    const [value, setValue] = React.useState<Dayjs | null>(dayjs('2022-04-17'));
    const {label, onChange, ...other} = props;

    const handleChange = (newValue: Dayjs): void => {
        setValue(newValue)
        return onChange(newValue)
    }

    return (
        <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DatePicker
                
                {...other}
                label={label}
                value={value}
                onChange={(newValue) => handleChange(newValue)}
            />
        </LocalizationProvider>
    );
}
