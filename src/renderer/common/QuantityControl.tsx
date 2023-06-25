import React from 'react';
import PropTypes from 'prop-types';
import {Box, IconButton, Stack} from '@mui/material';
import Minus from '@mui/icons-material/MinimizeTwoTone';
import {Add} from '@mui/icons-material';

interface QuantityControlProps {
    value: number;
    setValue:  React.Dispatch<React.SetStateAction<number>>;
}

const QuantityControl = ({value, setValue}: QuantityControlProps) => {
    const increment = () => setValue(Math.round((+value + 1) * 100) / 100);

    const decrement = () => {
        if (value > 0) {
            setValue(Math.round((+value - 1) * 100) / 100);
        }
    };

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setValue(parseFloat(event.target.value));
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'ArrowUp') {
            increment();
        } else if (event.key === 'ArrowDown') {
            decrement();
        }
    };

    return (
        <Stack
            direction="row"
            sx={{
                width: 'fit-content',
                margin: '0 auto',
            }}
        >
            <Box>
                <IconButton
                    size="small"
                    disabled={+value <= 0}
                    sx={{
                        height: 36,
                        width: 36,
                        border: ({palette}) => `1px solid ${palette.divider}`,
                    }}
                    onClick={decrement}
                >
                    <Minus sx={{mt: -1.75}}/>
                </IconButton>
            </Box>
            <Box
                component="input"
                type="number"
                min={0}
                value={value}
                sx={{
                    height: 36,
                    borderRadius: 2,
                    fontSize: 16,
                    color: 'text.primary',
                    width: 80,
                    textAlign: 'center',
                    border: ({palette}) => `1px solid ${palette.divider}`,
                    mx: 1,
                    background: 'transparent',
                    '&:focus': {
                        outline: 'none',
                    },
                }}
                onFocus={(e: React.FocusEvent<HTMLInputElement>) => e.target.select()}
                onKeyDown={handleKeyDown}
                onChange={handleChange}
            />
            <Box>
                <IconButton
                    size="small"
                    sx={{border: ({palette}) => `1px solid ${palette.divider}`}}
                    onClick={increment}
                >
                    <Add/>
                </IconButton>
            </Box>
        </Stack>
    );
};

QuantityControl.propTypes = {
    value: PropTypes.number.isRequired,
    setValue: PropTypes.func.isRequired,
};

export default QuantityControl;
