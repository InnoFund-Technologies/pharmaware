import * as React from 'react';
import {MemoryRouter} from 'react-router-dom';
import GlobalSearch from '../components/main/GlobalSearch';
import {useAppSelector} from '../util/reduxHooks';
import Router from '../containers/Router';
import Spinner from '../common/Spinner';
import DisplayUtil from '../common/DisplayUtil';
import Navigation from '../components/navigation/Navigation';
import AuthProvider from '../context/AuthProvider';
import DisplayProvider from '../context/DisplayProvider';
import AppFrame from './AppFrame';
import Theme from './Theme';
import CrashPage from "../pages/CrashPage";
import DispenseProvider from "../context/DispenseProvider";
import {withProfiler, ErrorBoundary} from "@sentry/react";
import '../assets/css/index.css';
import useEventListener from "../common/hooks/useEventListener";
import {useAction} from "../util/hooks";
import useKeyboardShortcuts from "../common/hooks/useKeyboardShortcuts";
import UtilityProvider from "../context/UtilityProvider";

const Dispenser = () => {
    const activation = useAppSelector((state) => state.activation);
    const globalSearch = useAppSelector((state) => state.globalSearch);
    const {handleGlobalSearch} = useAction();
    // const location = useLocation();

    useKeyboardShortcuts([
        {key: 'ctrl+s', action: () => console.log('s pressed')},
    ]);

    const openGlobalSearch = (event: KeyboardEvent) => {
        if (activation.status && location.pathname.split('/')[1] !== 'login') {
            if (event.shiftKey && event.code === 'KeyK') {
                if (globalSearch) {
                    console.log(false)
                    return handleGlobalSearch();
                }
                console.log(true)
                return handleGlobalSearch();
            }
        }
    }

    useEventListener('keypress', openGlobalSearch)

    return (
        <MemoryRouter>
            <ErrorBoundary fallback={<CrashPage/>}>
                <AuthProvider>
                        <UtilityProvider
                            locale="en-US"
                            numberFormat={
                                new Intl.NumberFormat("en-US", {
                                    style: "currency",
                                    currency: "USD",
                                })
                            }
                            textFormat={
                                new Intl.DateTimeFormat("en-US", {
                                    dateStyle: "full",
                                    timeStyle: "short",
                                })
                            }>
                            <Theme>
                                <AppFrame sysActStatus={activation.status}/>
                                <DisplayProvider>
                                    <Navigation sysActStatus={activation.status}/>
                                    <React.Suspense fallback={<Spinner/>}>
                                        <DispenseProvider>
                                            <Router/>
                                            <DisplayUtil/>
                                            <GlobalSearch/>
                                        </DispenseProvider>
                                    </React.Suspense>
                                </DisplayProvider>
                            </Theme>
                        </UtilityProvider>
                </AuthProvider>
            </ErrorBoundary>
        </MemoryRouter>
    );
};

export default withProfiler(Dispenser)
