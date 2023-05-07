import { useParams } from 'react-router';
import preferences from '../json/preferences.json';
import Section from '../containers/Section';
import Header from '../components/header/Header';
import { handleTableSearchFunc } from '../common/Methods';
import PurchasesInvTable from '../components/purchases/PurchasesInvTable';
import PurchasesInvoice from '../components/purchases/PurchasesInvoice';

const PurchasesInv = () => {
  const { invID } = useParams();
  return (
    <Section>
      <Header
        header="Purchases Invoice"
        searchFunc={handleTableSearchFunc('purchasesInv')}
      />
      {invID === 'all' ? (
        <PurchasesInvTable preferences={preferences} />
      ) : (
        <PurchasesInvoice />
      )}
    </Section>
  );
};

export default PurchasesInv;
