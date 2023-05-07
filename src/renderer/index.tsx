import * as React from 'react';
import {createRoot} from 'react-dom/client';
import {Provider} from 'react-redux';
import store from './redux/store';
import Dispenser from './containers/Dispenser';
import {init} from '@sentry/electron/renderer';
import {init as reactInit} from '@sentry/react'

init({
    // dsn: process.env.ELECTRON_REACT_APP_SENTRY_DNS,
}, reactInit);


const root = createRoot(document.getElementById('root') as HTMLElement)
const App = (
    <React.StrictMode>
        <Provider store={store}>
            <Dispenser/>
        </Provider>
    </React.StrictMode>
);

root.render(App);
