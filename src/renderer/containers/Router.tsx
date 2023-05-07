import * as React from 'react';
import {
  createRoutesFromChildren,
  matchRoutes,
  useLocation,
  useNavigationType,
  useRoutes,
} from 'react-router-dom';
import { Box, Button, Typography } from '@mui/material';
import * as Sentry from '@sentry/react';
import { wrapUseRoutes } from '@sentry/react';
import Main from '../pages/Main';
import Login from '../auth/Login';
import slowImport from '../util/slowImport';
import ManagePatient from '../components/patients/ManagePatient';

const RequireAuth = React.lazy(() =>
  slowImport(import('../auth/RequireAuth'))
);
const Designations = React.lazy(() =>
  slowImport(import('../pages/Designations'))
);
const Attendance = React.lazy(() =>
  slowImport(import('../pages/Attendance'))
);
const LeaveSettings = React.lazy(() =>
  slowImport(import('../pages/LeaveSettings'))
);
const Printing = React.lazy(() =>
  slowImport(import('../components/controlPanel/Printing'))
);
const Dashboard = React.lazy(() =>
  slowImport(import('../pages/Dashboard'))
);
const Feedback = React.lazy(() =>
  slowImport(import('../components/controlPanel/Feedback'))
);
const AddProduct = React.lazy(() =>
  slowImport(import('../pages/AddProduct'))
);
const Services = React.lazy(() =>
  slowImport(import('../pages/Services'))
);
const Lisence = React.lazy(() => slowImport(import('../pages/License')));
const Documentation = React.lazy(() =>
  slowImport(import('../pages/Documentation'))
);
const Inventory = React.lazy(() =>
  slowImport(import('../pages/Inventory'))
);
const PurchasesInv = React.lazy(() =>
  slowImport(import('../pages/PurchasesInv'))
);
const User = React.lazy(() => slowImport(import('../pages/User')));
const POS = React.lazy(() => slowImport(import('../pages/POS')));
const Locumn = React.lazy(() => slowImport(import('../pages/Locum')));
const Users = React.lazy(() => slowImport(import('../pages/Users')));
const Labels = React.lazy(() => slowImport(import('../pages/Labels')));
const Patients = React.lazy(() =>
  slowImport(import('../pages/Patients'))
);
const Transactions = React.lazy(() =>
  slowImport(import('../pages/Transactions'))
);
const MergePatients = React.lazy(() =>
  slowImport(import('../pages/MergePatients'))
);
const Settings = React.lazy(() =>
  slowImport(import('../pages/Settings'))
);
const DrugsTable = React.lazy(() =>
  slowImport(import('../pages/DrugsTable'))
);
const InvWriteOff = React.lazy(() =>
  slowImport(import('../pages/InvWriteOff'))
);
const Suspended = React.lazy(() =>
  slowImport(import('../pages/Suspended'))
);
const Quotation = React.lazy(() =>
  slowImport(import('../pages/Quotation'))
);
const Dispense = React.lazy(() =>
  slowImport(import('../pages/Dispense'))
);
const Directions = React.lazy(() =>
  slowImport(import('../pages/Directions'))
);
const Physician = React.lazy(() =>
  slowImport(import('../pages/Physician'))
);
const PettyCash = React.lazy(() =>
  slowImport(import('../pages/PettyCash'))
);
const GeneralSettings = React.lazy(() =>
  slowImport(import('../components/controlPanel/GeneralSettings'))
);
const ProductDefaults = React.lazy(() =>
  slowImport(import('../components/controlPanel/ProductDefaults'))
);
const InventoryImpects = React.lazy(() =>
  slowImport(import('../components/controlPanel/InventoryImpects'))
);
const AddManufacturer = React.lazy(() =>
  slowImport(import('../pages/AddManufacturer'))
);
const InventoryCount = React.lazy(() =>
  slowImport(import('../pages/InventoryCount'))
);
const SysActivityLog = React.lazy(() =>
  slowImport(import('../pages/SysActivityLog'))
);
const StockOut = React.lazy(() =>
  slowImport(import('../pages/StockOut'))
);
const ExpiringProducts = React.lazy(() =>
  slowImport(import('../pages/ExpiringProducts'))
);
const BatchInvoicing = React.lazy(() =>
  slowImport(import('../pages/BatchInvoicing'))
);
const Preferences = React.lazy(() =>
  slowImport(import('../components/controlPanel/Preferences'))
);
const Invoicing = React.lazy(() =>
  slowImport(import('../pages/Invoicing'))
);
const ChangePassword = React.lazy(() =>
  slowImport(import('../pages/ChangePassword'))
);
const ReceiveStock = React.lazy(() =>
  slowImport(import('../components/stock/ReceiveStock'))
);
const PatientProfile = React.lazy(() =>
  slowImport(import('../pages/PatientProfile'))
);
const ScripMaintenance = React.lazy(() =>
  slowImport(import('../pages/ScriptMaintenance'))
);

Sentry.init({
  integrations: [
    new Sentry.BrowserTracing({
      routingInstrumentation: Sentry.reactRouterV6Instrumentation(
        React.useEffect,
        useLocation,
        useNavigationType,
        createRoutesFromChildren,
        matchRoutes
      ),
    }),
  ],
  tracesSampleRate: 1.0,
});

const useSentryRoutes = wrapUseRoutes(useRoutes);

const Router = () =>
  useSentryRoutes([
    { path: '/login', element: <Login /> },
    {
      path: '/dispensing/quotation',
      element: <Quotation />,
    },

    {
      path: '/',
      element: (
        <RequireAuth>
          <Main />
        </RequireAuth>
      ),
    },
    {
      path: '/transactions/history',
      element: (
        <RequireAuth>
          <Transactions />
        </RequireAuth>
      ),
    },
    {
      path: '/dispensing/patients',
      element: (
        <RequireAuth>
          <Patients />
        </RequireAuth>
      ),
    },
    {
      path: '/dispensing/patients/manage/:action',
      element: (
        <RequireAuth>
          <ManagePatient />
        </RequireAuth>
      ),
    },
    {
      path: '/dispensing/patients/:id',
      element: (
        <RequireAuth>
          <PatientProfile />
        </RequireAuth>
      ),
    },
    {
      path: '/dispensing/suspended',
      element: (
        <RequireAuth>
          <Suspended />
        </RequireAuth>
      ),
    },
    {
      path: '/transactions/pos/tender',
      element: (
        <RequireAuth>
          <POS />
        </RequireAuth>
      ),
    },
    {
      path: '/dispensing/merge-patients',
      element: (
        <RequireAuth>
          <MergePatients />
        </RequireAuth>
      ),
    },
    {
      path: '/general/labels',
      element: (
        <RequireAuth>
          <Labels />
        </RequireAuth>
      ),
    },
    {
      path: '/dispensing/dispense/:rx',
      element: (
        <RequireAuth>
          <Dispense />
        </RequireAuth>
      ),
    },
    {
      path: '/dispensing/alter-script',
      element: (
        <RequireAuth>
          <ScripMaintenance />
        </RequireAuth>
      ),
    },
    {
      path: '/transactions/pettycash',
      element: (
        <RequireAuth>
          <PettyCash />
        </RequireAuth>
      ),
    },
    {
      path: '/transactions/batch-invoicing',
      element: (
        <RequireAuth>
          <BatchInvoicing />
        </RequireAuth>
      ),
    },
    {
      path: '/transactions/invoicing',
      element: (
        <RequireAuth>
          <Invoicing />
        </RequireAuth>
      ),
    },
    {
      path: '/transactions/purchases/inv/:invID',
      element: (
        <RequireAuth>
          <PurchasesInv />
        </RequireAuth>
      ),
    },
    {
      path: '/inventory',
      element: (
        <RequireAuth>
          <Inventory />
        </RequireAuth>
      ),
    },
    {
      path: '/inventory/write-off',
      element: (
        <RequireAuth>
          <InvWriteOff />
        </RequireAuth>
      ),
    },
    {
      path: '/inventory/nearexp',
      element: (
        <RequireAuth>
          <ExpiringProducts />
        </RequireAuth>
      ),
    },
    {
      path: '/inventory/count',
      element: (
        <RequireAuth>
          <InventoryCount />
        </RequireAuth>
      ),
    },
    {
      path: '/inventory/receive-stock',
      element: (
        <RequireAuth>
          <ReceiveStock />
        </RequireAuth>
      ),
    },
    {
      path: '/inventory/stockout',
      element: (
        <RequireAuth>
          <StockOut />
        </RequireAuth>
      ),
    },
    {
      path: '/inventory/add-drug',
      element: (
        <RequireAuth>
          <AddProduct />
        </RequireAuth>
      ),
    },
    {
      path: '/reports/sys-logs',
      element: (
        <RequireAuth>
          <SysActivityLog />
        </RequireAuth>
      ),
    },
    {
      path: '/admin/users',
      element: (
        <RequireAuth>
          <Users />
        </RequireAuth>
      ),
    },
    {
      path: '/admin/users/:userid',
      element: (
        <RequireAuth>
          <User />
        </RequireAuth>
      ),
    },
    {
      path: '/admin/change-pasword',
      element: (
        <RequireAuth>
          <ChangePassword />
        </RequireAuth>
      ),
    },
    {
      path: '/drugstable/:page',
      element: (
        <RequireAuth>
          <DrugsTable />
        </RequireAuth>
      ),
    },
    {
      path: '/maint/directions',
      element: (
        <RequireAuth>
          <Directions />
        </RequireAuth>
      ),
    },
    {
      path: '/maint/physicians',
      element: (
        <RequireAuth>
          <Physician />
        </RequireAuth>
      ),
    },
    {
      path: '/maint/locumn',
      element: (
        <RequireAuth>
          <Locumn />
        </RequireAuth>
      ),
    },
    {
      path: '/maint/services',
      element: (
        <RequireAuth>
          <Services />
        </RequireAuth>
      ),
    },
    {
      path: '/system/lisence',
      element: (
        <RequireAuth>
          <Lisence />
        </RequireAuth>
      ),
    },
    {
      path: '/admin/settings',
      element: (
        <RequireAuth>
          <Settings />
        </RequireAuth>
      ),
      children: [
        { path: 'general', element: <GeneralSettings /> },
        { path: 'pDefaults', element: <ProductDefaults /> },
        { path: 'invImpects', element: <InventoryImpects /> },
        { path: 'designations', element: <Designations /> },
        { path: 'attendance', element: <Attendance /> },
        { path: 'printing', element: <Printing /> },
        { path: 'leaveset', element: <LeaveSettings /> },
        { path: 'dashboard', element: <Dashboard /> },
        { path: 'preferences', element: <Preferences /> },
        { path: 'feedback', element: <Feedback /> },
        { path: 'addmanufacturer', element: <AddManufacturer /> },
        { path: 'documentation', element: <Documentation /> },
        {
          path: '*',
          element: (
            <Box className="center">
              <Typography variant="h4">Page Not Found (-_-)</Typography>
              <Box pt={3}>
                <Button variant="contained">Go Back</Button>
              </Box>
            </Box>
          ),
        },
      ],
    },
    {
      path: '*',
      element: (
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%,-50%)',
          }}
        >
          <Box pb={2}>
            <Typography variant="h3">Page Not Found (-_-)!</Typography>
          </Box>
          <Button variant="contained" onClick={() => window.history.back()}>
            Go Back
          </Button>
        </Box>
      ),
    },
  ]);

export default Router;
