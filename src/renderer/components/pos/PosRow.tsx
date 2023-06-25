import React from 'react';
import {IconButton, TableCell, TableRow, Typography} from '@mui/material';
import {Add} from '@mui/icons-material';
import QuantityControl from '../../common/QuantityControl';
import {ISale} from "../../interface";
import {useMoneyFormatter} from "../../context/UtilityProvider";

interface PosRowProps {
    product: ISale;
    handleControl: (prod: ISale) => void;
}

const totalCalc = ({discount, sellPrice, quantity,}: {
    discount: number;
    sellPrice: number;
    quantity: number;
}): number => {
    return sellPrice * quantity - sellPrice * quantity * (discount / 100);
};

const PosRow = (props: PosRowProps) => {
    const {numberFormat} = useMoneyFormatter()
    const {product, handleControl} = props;
    const {tradeName, sellPrice, discount, quantity, form, strength, total} = product;
    const [value, setValue] = React.useState(quantity);

    React.useEffect(() => {
        const newProd = {
            ...product,
            quantity: value,
            total: totalCalc({discount, sellPrice, quantity: value}),
        };
        handleControl(newProd);
    }, [discount, handleControl, product, sellPrice, value]);

    return (
        <TableRow
            key={tradeName + quantity + sellPrice}
            sx={{
                '&:last-child td, &:last-child th': {border: 0},
            }}
        >
            <TableCell component="th" scope="row">
                <Typography
                    variant="body1"
                    sx={{
                        fontWeight: 500,
                        textTransform: 'capitalize',
                    }}
                >
                    {tradeName}
                </Typography>
                <Typography variant="body2" sx={{textTransform: 'capitalize'}} color="textSecondary">
                    {form}&nbsp;|&nbsp;{strength}
                </Typography>
            </TableCell>
            <TableCell sx={{fontSize: '1rem'}}>
                {numberFormat.format(sellPrice)}
            </TableCell>
            <TableCell align="center">
                <QuantityControl value={value} setValue={setValue}/>
            </TableCell>
            <TableCell align="center">
                {discount === 0 ? (
                    <IconButton size="small">
                        <Add/>
                    </IconButton>
                ) : (
                    discount
                )}
            </TableCell>
            <TableCell align="right" sx={{fontSize: '1rem'}}>
                {numberFormat.format(total)}
            </TableCell>
        </TableRow>
    );
};

export default PosRow;
