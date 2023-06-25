import { useParams } from 'react-router';
import preferences from '../json/preferences.json';
import Header from '../components/header/Header';
import { handleTableSearchFunc } from '../common/Methods';
import PurchasesInvTable from '../components/purchases/PurchasesInvTable';
import PurchasesInvoice from '../components/purchases/PurchasesInvoice';
import {Container} from "@mui/material";

const PurchasesInv = () => {
  const { invID } = useParams();
  return (
    <Container>
      <Header
        header="Purchases Invoice"
        searchFunc={handleTableSearchFunc('purchasesInv')}
      />
      {invID === 'all' ? (
        <PurchasesInvTable preferences={preferences} />
      ) : (
        <PurchasesInvoice />
      )}
    </Container>
  );
};

export default PurchasesInv;
