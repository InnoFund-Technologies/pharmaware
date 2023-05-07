import * as React from 'react';
import { visuallyHidden } from '@mui/utils';
import { Box } from '@mui/material';
import { useDisplay } from '../context/DisplayProvider';
import Notification from './Notification';
import PharmModal from '../components/patients/PharmModal';
import PatientData from '../components/patients/PatientData';
import PharmDialog from '../components/dialog/PharmDialog';

const DisplayUtil = () => {
  const { show, data } = useDisplay();
  const key = show.split('.');
  const open = show !== '';

  switch (key[0]) {
    case 'dialog':
      return <PharmDialog open={open} data={data} component={key[1]} />;

    case 'patientData':
      return (
        <PharmModal open={open}>
          <PatientData data={data} />
        </PharmModal>
      );

    case 'modal':
      return <PharmModal open={open} data={data} component={key[1]} />;

    case 'noty':
      return (
        <Notification
          autoHideDuration={5000}
          open={open}
          message={data.message}
          component={key[1]}
        />
      );
    default:
      return <Box sx={{ visuallyHidden }} />;
  }
};

export default DisplayUtil;
