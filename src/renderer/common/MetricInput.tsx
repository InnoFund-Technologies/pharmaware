import React from "react";
import {InputAdornment, TextField} from "@mui/material";

type Size = 'medium' | 'small';

interface MetricInputProps {
    adornment: string;
    size: Size;
    name: string;
    value: string | number;
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
    fullWidth: boolean;
    label: string;
}

const MetricInput = (props: MetricInputProps) => {
    const {adornment, size = 'medium', onChange, label, fullWidth, value: initialValue} = props;
    const [value, setValue] = React.useState<string | number>(initialValue);

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setValue(event.target.value);
        return onChange(event)
    }

    return (
        <TextField
            size={size}
            label={label}
            value={value}
            fullWidth={fullWidth}
            onChange={handleChange}
            type="number"
            InputProps={{
                endAdornment: (
                    <InputAdornment position="end">{adornment}</InputAdornment>
                ),
            }}
        />
    );
}

export default MetricInput;
