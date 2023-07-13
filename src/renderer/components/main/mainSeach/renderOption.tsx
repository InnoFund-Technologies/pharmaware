import React from 'react';
import {Box, Chip, Divider, Stack, Typography} from '@mui/material';
import {IDrug, IPage, IPatient, SearchBy, SearchData} from "@renderer/interface";

function PatientRow(params: Partial<IPatient>) {
    const {address, name, gender} = params;
    return gender ? (
        <Box sx={{px: 2, py: 0.8}}>
            <Box
                sx={{
                    display: 'flex',
                    textTransform: 'capitalize',
                }}
            >
                <Chip label="Drug"/>
                <Divider flexItem orientation="vertical" sx={{mx: 1}}/>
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
            <Typography component="address" color="text.secondary" variant="caption">
                {`${address?.house} ${address?.city}`}
            </Typography>
        </Box>
    ) : (
        <></>
    );
}

function PageRow(params: Partial<IPage>) {
    const {pageName, command} = params;
    return pageName ? (
        <Box
            sx={{
                display: 'flex',
                alignItems: 'center',
                height: '100%',
                width: '100%',
                px: 2,
                py: 1,
            }}
        >
            <Chip label="Page"/>
            <Divider flexItem orientation="vertical" sx={{mx: 1}}/>
            <Typography
                variant="body2"
                noWrap
                sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    width: '100%',
                    fontWeight: 'inherit',
                }}
            >
                {pageName}
                {command}
            </Typography>
        </Box>
    ) : (
        <></>
    );
}

function DrugRow(params: Partial<IDrug>) {
    const {form, strength, tradeName, code} = params;
    return code ? (
        <Box
            sx={{
                display: 'flex',
                alignItems: 'center',
                height: '100%',
                width: '100%',
                px: 2,
                py: 1,
            }}
        >
            <Chip label="Drug"/>
            <Divider flexItem orientation="vertical" sx={{mx: 1}}/>
            <Typography
                component="small"
                variant="body2"
                sx={{
                    whiteSpace: 'nowrap',
                    fontWeight: 'inherit',
                }}
                color="text.secondary">
                {form}&nbsp;{strength}
            </Typography>
            <Typography
                variant="body2"
                noWrap
                sx={{
                    display: 'block',
                    width: '100%',
                    ml: 1,
                    fontWeight: 'inherit',
                }}
            >
                {tradeName}
            </Typography>
        </Box>
    ) : (
        <></>
    );
}

const getRenderOption = (searchBy: SearchBy, params: SearchData) => {
    switch (searchBy) {
        case 'drug':
            return <DrugRow {...params} />;
        case 'page':
            return <PageRow {...params} />;
        case 'patient':
            return <PatientRow {...params} />;
        default:
            return (
                <>
                    <DrugRow {...params} />
                    <PageRow {...params} />
                    <PatientRow {...params} />
                </>
            );
    }
};

const renderOption =
    (searchBy: SearchBy) =>
        (props: React.HTMLAttributes<HTMLLIElement>, params: SearchData) => {
            const {code, pageName, id} = params;
            const key = `renderOption-${(!!code && 'drug-') || (!!pageName && 'page-') || (!!id && 'patient-')
            }${code || id || pageName}`;

            return (
                <Box
                    {...props}
                    component="li"
                    id={key}
                    key={key}
                    sx={{
                        textTransform: 'capitalize',
                        padding: '0 !important',
                        fontWeight: 200,
                    }}
                >
                    {getRenderOption(searchBy, params)}
                </Box>
            );
        };

export default renderOption;
