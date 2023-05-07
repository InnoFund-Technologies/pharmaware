import * as React from 'react';
import {MemoryRouter} from 'react-router-dom';
import * as Sentry from '@sentry/react';
// import GlobalSearch from '../components/main/GlobalSearch';
import {useAppSelector} from '../util/reduxHooks';
import Router from '../containers/Router';
import Spinner from '../common/Spinner';
import DisplayUtil from '../common/DisplayUtil';
import Navigation from '../components/navigation/Navigation';
import AuthProvider from '../context/AuthProvider';
import PrefsProvider from '../context/PrefsProvider';
import DisplayProvider from '../context/DisplayProvider';
import AppFrame from './AppFrame';
import Theme from './Theme';
import CrashPage from "../pages/CrashPage";
import DispenseProvider from "../context/DispenseProvider";
import {hot} from "react-hot-loader";
import '../assets/css/index.css';

const Dispenser = () => {
    const activation = useAppSelector((state) => state.activation);

    return (
        <MemoryRouter>
            <Sentry.ErrorBoundary fallback={<CrashPage/>}>
                <AuthProvider>
                    <PrefsProvider>
                        <Theme>
                            <AppFrame sysActStatus={activation.status}/>
                            <DisplayProvider>
                                <Navigation sysActStatus={activation.status}/>
                                <React.Suspense fallback={<Spinner/>}>
                                    <DispenseProvider>
                                        <Router/>
                                        <DisplayUtil/>
                                        {/* <GlobalSearch /> */}
                                    </DispenseProvider>
                                </React.Suspense>
                            </DisplayProvider>
                        </Theme>
                    </PrefsProvider>
                </AuthProvider>
            </Sentry.ErrorBoundary>
        </MemoryRouter>
    );
};

export default Sentry.withProfiler(
    hot(module)(Dispenser),
    {name: 'pharmaware-dispenser'}
);
