import * as React from 'react';
import {
    createRoutesFromChildren,
    matchRoutes,
    useLocation,
    useNavigationType,
    useRoutes,
} from 'react-router-dom';
import {Box, Button, Typography} from '@mui/material';
import * as Sentry from '@sentry/react';
import {wrapUseRoutes} from '@sentry/react';
import Main from '@renderer/pages/Main';
import Login from '../auth/Login';
import slowImport from '../util/slowImport';
import ManagePatient from '@renderer/components/patients/ManagePatient';

const RequireAuth = React.lazy(() =>
    slowImport(import('../auth/RequireAuth'))
);
const Designations = React.lazy(() =>
    slowImport(import('@renderer/pages/Designations'))
);
const Attendance = React.lazy(() =>
    slowImport(import('@renderer/pages/Attendance'))
);
const LeaveSettings = React.lazy(() =>
    slowImport(import('@renderer/pages/LeaveSettings'))
);
const Engineer = React.lazy(() =>
    slowImport(import('@renderer/pages/Engineer'))
);
const Printing = React.lazy(() =>
    slowImport(import('@renderer/components/controlPanel/Printing'))
);
const Dashboard = React.lazy(() =>
    slowImport(import('@renderer/pages/Dashboard'))
);
const Feedback = React.lazy(() =>
    slowImport(import('@renderer/components/controlPanel/Feedback'))
);
const AddProduct = React.lazy(() =>
    slowImport(import('@renderer/pages/AddProduct'))
);
const Services = React.lazy(() =>
    slowImport(import('@renderer/pages/Services'))
);
const Lisence = React.lazy(() => slowImport(import('@renderer/pages/License')));
const Documentation = React.lazy(() =>
    slowImport(import('@renderer/pages/Documentation'))
);
const Inventory = React.lazy(() =>
    slowImport(import('@renderer/pages/Inventory'))
);
const PurchasesInv = React.lazy(() =>
    slowImport(import('@renderer/pages/PurchasesInv'))
);
const User = React.lazy(() => slowImport(import('@renderer/pages/User')));
const POS = React.lazy(() => slowImport(import('@renderer/pages/POS')));
const Locumn = React.lazy(() => slowImport(import('@renderer/pages/Locum')));
const Users = React.lazy(() => slowImport(import('@renderer/pages/Users')));
const Labels = React.lazy(() => slowImport(import('@renderer/pages/Labels')));
const Patients = React.lazy(() =>
    slowImport(import('@renderer/pages/Patients'))
);
const Transactions = React.lazy(() =>
    slowImport(import('@renderer/pages/Transactions'))
);
const MergePatients = React.lazy(() =>
    slowImport(import('@renderer/pages/MergePatients'))
);
const Settings = React.lazy(() =>
    slowImport(import('@renderer/pages/Settings'))
);
const DrugsTable = React.lazy(() =>
    slowImport(import('@renderer/pages/DrugsTable'))
);
const InvWriteOff = React.lazy(() =>
    slowImport(import('@renderer/pages/InvWriteOff'))
);
const Suspended = React.lazy(() =>
    slowImport(import('@renderer/pages/Suspended'))
);
const Quotation = React.lazy(() =>
    slowImport(import('@renderer/pages/Quotation'))
);
const Dispense = React.lazy(() =>
    slowImport(import('@renderer/pages/Dispense'))
);
const Directions = React.lazy(() =>
    slowImport(import('@renderer/pages/Directions'))
);
const Physician = React.lazy(() =>
    slowImport(import('@renderer/pages/Physician'))
);
const PettyCash = React.lazy(() =>
    slowImport(import('@renderer/pages/PettyCash'))
);
const GeneralSettings = React.lazy(() =>
    slowImport(import('@renderer/components/controlPanel/GeneralSettings'))
);
const ProductDefaults = React.lazy(() =>
    slowImport(import('@renderer/components/controlPanel/ProductDefaults'))
);
const InventoryImpects = React.lazy(() =>
    slowImport(import('@renderer/components/controlPanel/InventoryImpects'))
);
const AddManufacturer = React.lazy(() =>
    slowImport(import('@renderer/pages/AddManufacturer'))
);
const InventoryCount = React.lazy(() =>
    slowImport(import('@renderer/pages/InventoryCount'))
);
const SysActivityLog = React.lazy(() =>
    slowImport(import('@renderer/pages/SysActivityLog'))
);
const StockOut = React.lazy(() =>
    slowImport(import('@renderer/pages/StockOut'))
);
const ExpiringProducts = React.lazy(() =>
    slowImport(import('@renderer/pages/ExpiringProducts'))
);
const BatchInvoicing = React.lazy(() =>
    slowImport(import('@renderer/pages/BatchInvoicing'))
);
const Preferences = React.lazy(() =>
    slowImport(import('@renderer/components/controlPanel/Preferences'))
);
const Invoicing = React.lazy(() =>
    slowImport(import('@renderer/pages/Invoicing'))
);
const ChangePassword = React.lazy(() =>
    slowImport(import('@renderer/pages/ChangePassword'))
);
const ReceiveStock = React.lazy(() =>
    slowImport(import('@renderer/components/stock/ReceiveStock'))
);
const PatientProfile = React.lazy(() =>
    slowImport(import('@renderer/pages/PatientProfile'))
);
const ScripMaintenance = React.lazy(() =>
    slowImport(import('@renderer/pages/ScriptMaintenance'))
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
        {path: '/login', element: <Login/>},
        {
            path: '/dispensing/quotation',
            element: <Quotation/>,
        },

        {
            path: '/',
            element: (
                <RequireAuth>
                    <Main/>
                </RequireAuth>
            ),
        },
        {
            path: '/transactions/history',
            element: (
                <RequireAuth>
                    <Transactions/>
                </RequireAuth>
            ),
        },
        {
            path: '/dispensing/patients',
            element: (
                <RequireAuth>
                    <Patients/>
                </RequireAuth>
            ),
        },
        {
            path: '/dispensing/patients/manage/:action',
            element: (
                <RequireAuth>
                    <ManagePatient/>
                </RequireAuth>
            ),
        },
        {
            path: '/dispensing/patients/:id',
            element: (
                <RequireAuth>
                    <PatientProfile/>
                </RequireAuth>
            ),
        },
        {
            path: '/dispensing/suspended',
            element: (
                <RequireAuth>
                    <Suspended/>
                </RequireAuth>
            ),
        },
        {
            path: '/transactions/pos/tender',
            element: (
                <RequireAuth>
                    <POS/>
                </RequireAuth>
            ),
        },
        {
            path: '/dispensing/merge-patients',
            element: (
                <RequireAuth>
                    <MergePatients/>
                </RequireAuth>
            ),
        },
        {
            path: '/general/labels',
            element: (
                <RequireAuth>
                    <Labels/>
                </RequireAuth>
            ),
        },
        {
            path: '/dispensing/dispense/:rx',
            element: (
                <RequireAuth>
                    <Dispense/>
                </RequireAuth>
            ),
        },
        {
            path: '/dispensing/alter-script',
            element: (
                <RequireAuth>
                    <ScripMaintenance/>
                </RequireAuth>
            ),
        },
        {
            path: '/transactions/pettycash',
            element: (
                <RequireAuth>
                    <PettyCash/>
                </RequireAuth>
            ),
        },
        {
            path: '/transactions/batch-invoicing',
            element: (
                <RequireAuth>
                    <BatchInvoicing/>
                </RequireAuth>
            ),
        },
        {
            path: '/transactions/invoicing',
            element: (
                <RequireAuth>
                    <Invoicing/>
                </RequireAuth>
            ),
        },
        {
            path: '/transactions/purchases/inv/:invID',
            element: (
                <RequireAuth>
                    <PurchasesInv/>
                </RequireAuth>
            ),
        },
        {
            path: '/inventory',
            element: (
                <RequireAuth>
                    <Inventory/>
                </RequireAuth>
            ),
        },
        {
            path: '/inventory/write-off',
            element: (
                <RequireAuth>
                    <InvWriteOff/>
                </RequireAuth>
            ),
        },
        {
            path: '/inventory/nearexp',
            element: (
                <RequireAuth>
                    <ExpiringProducts/>
                </RequireAuth>
            ),
        },
        {
            path: '/inventory/count',
            element: (
                <RequireAuth>
                    <InventoryCount/>
                </RequireAuth>
            ),
        },
        {
            path: '/inventory/receive-stock',
            element: (
                <RequireAuth>
                    <ReceiveStock/>
                </RequireAuth>
            ),
        },
        {
            path: '/inventory/stockout',
            element: (
                <RequireAuth>
                    <StockOut/>
                </RequireAuth>
            ),
        },
        {
            path: '/inventory/add-drug',
            element: (
                <RequireAuth>
                    <AddProduct/>
                </RequireAuth>
            ),
        },
        {
            path: '/reports/sys-logs',
            element: (
                <RequireAuth>
                    <SysActivityLog/>
                </RequireAuth>
            ),
        },
        {
            path: '/admin/users',
            element: (
                <RequireAuth>
                    <Users/>
                </RequireAuth>
            ),
        },
        {
            path: '/admin/users/:userid',
            element: (
                <RequireAuth>
                    <User/>
                </RequireAuth>
            ),
        },
        {
            path: '/admin/change-pasword',
            element: (
                <RequireAuth>
                    <ChangePassword/>
                </RequireAuth>
            ),
        },
        {
            path: '/drugstable/:page',
            element: (
                <RequireAuth>
                    <DrugsTable/>
                </RequireAuth>
            ),
        },
        {
            path: '/maintenance/directions',
            element: (
                <RequireAuth>
                    <Directions/>
                </RequireAuth>
            ),
        },
        {
            path: '/maintenance/physicians',
            element: (
                <RequireAuth>
                    <Physician/>
                </RequireAuth>
            ),
        },
        {
            path: '/maintenance/locumn',
            element: (
                <RequireAuth>
                    <Locumn/>
                </RequireAuth>
            ),
        },
        {
            path: '/maintenance/services',
            element: (
                <RequireAuth>
                    <Services/>
                </RequireAuth>
            ),
        },
        {
            path: '/system/licence',
            element: (
                <RequireAuth>
                    <Lisence/>
                </RequireAuth>
            ),
        }, {
            path: '/admin/engineer',
            element: (
                <RequireAuth>
                    <Engineer/>
                </RequireAuth>
            )
        },
        {
            path: '/admin/settings',
            element: (
                <RequireAuth>
                    <Settings/>
                </RequireAuth>
            ),
            children: [
                {path: 'general', element: <GeneralSettings/>},
                {path: 'pDefaults', element: <ProductDefaults/>},
                {path: 'invImpects', element: <InventoryImpects/>},
                {path: 'designations', element: <Designations/>},
                {path: 'attendance', element: <Attendance/>},
                {path: 'printing', element: <Printing/>},
                {path: 'leave-set', element: <LeaveSettings/>},
                {path: 'dashboard', element: <Dashboard/>},
                {path: 'preferences', element: <Preferences/>},
                {path: 'feedback', element: <Feedback/>},
                {path: 'add-manufacturer', element: <AddManufacturer/>},
                {path: 'documentation', element: <Documentation/>},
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
