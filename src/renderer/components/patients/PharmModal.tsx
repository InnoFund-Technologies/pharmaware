import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import { visuallyHidden } from '@mui/utils';
import { useDisplay } from '../../context/DisplayProvider';
import ZXRead from '../printOuts/ZXRead';
import Receipts from '../printOuts/Receipts';
import AddNewUser from '../users/AddNewUser';
import BackupRestore from '../../pages/BackupRestore';
import PatientHistory from './PatientHistory';

const style = {
  position: 'absolute',
  top: '53%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  minWidth: 400,
  overflow: 'hidden',
  maxHeight: { xs: '95%', md: '90%' },
  maxWidth: { xs: '90%', md: '95%' },
  boxShadow: 3,
  borderRadius: 4,
};

const getModalContent = (component: string, data: { id: string }) => {
  const key = component.split('_');
  switch (key[0]) {
    case 'read':
      return <ZXRead readType={key[1]} />;
    case 'receipts':
      return <Receipts receiptID={key[1]} />;
    case 'add-user':
      return <AddNewUser />;
    case 'backup':
      return <BackupRestore />;
    case 'patient-history':
      return <PatientHistory id={data.id} />;

    default:
      return <Box sx={{ visuallyHidden }} />;
  }
};

interface PharmModalProps {
  open: boolean;
  data: { id: string } | any;
  component: string;
}

const PharmModal = ({ open, data, component }: PharmModalProps) => {
  const { handleModal } = useDisplay();
  return (
    <Modal open={open} onClose={() => handleModal(null)}>
      <Box sx={style}>{getModalContent(component, data)}</Box>
    </Modal>
  );
};

export default PharmModal;
