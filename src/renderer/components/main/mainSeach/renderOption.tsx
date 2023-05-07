import React from 'react';
import { Box, Divider, Typography } from '@mui/material';
import { Patient } from '../../redux/patientsReducer';
import { Drug } from '../../redux/drugsReducer';
import { Data, Page, SearchBy } from '../mainTypes';

function PatientRow(params: Partial<Patient>) {
  const { address, name, gender } = params;
  return gender ? (
    <Box sx={{ px: 2, py: 0.8 }}>
      <Box
        sx={{
          display: 'flex',
          textTransform: 'capitalize',
        }}
      >
        <Typography component="div" sx={{ minWidth: { xs: 200 } }}>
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

function PageRow(params: Partial<Page>) {
  const { pageName, cmmd } = params;
  return pageName ? (
    <Box
      sx={{
        display: 'flex',
        height: '100%',
        py: 1,
        px: 2,
        width: '100%',
        justifyContent: 'space-between',
        fontWeight: 'inherit',
        letterSpacing: 0.3,
      }}
    >
      <Typography variant="body2">{pageName}</Typography>
      <Typography
        sx={{
          textTransform: 'uppercase',
          fontWeight: 'inherit',
        }}
        variant="caption"
        component="code"
        color="text.secondary"
      >
        {cmmd}
      </Typography>
    </Box>
  ) : (
    <></>
  );
}

function DrugRow(params: Partial<Drug>) {
  const { form, str, tradeName, code } = params;
  return code ? (
    <Box
      sx={{
        display: 'flex',
        height: '100%',
        width: '100%',
        px: 2,
        py: 1,
      }}
    >
      <Typography
        component="small"
        variant="body2"
        sx={{
          whiteSpace: 'nowrap',
          fontWeight: 'inherit',
        }}
        color="text.secondary"
      >
        {form}&nbsp;{str}
      </Typography>
      <Divider flexItem orientation="vertical" sx={{ mx: 1 }} />
      &nbsp;
      <Typography
        variant="body2"
        noWrap
        sx={{
          display: 'block',
          width: '100%',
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

const getRenderOption = (searchBy: SearchBy, params: Data) => {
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
    (props: React.HTMLAttributes<HTMLLIElement>, params: Data) => {
      const { code, pageName, id } = params;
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
