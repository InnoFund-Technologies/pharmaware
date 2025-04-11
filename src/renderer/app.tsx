import {createRoot} from "react-dom/client";
import {Provider} from "react-redux";
import store from "@redux/store";
import Dispenser from "@renderer/layout/dispenser";
import * as React from "react";

const root = document.getElementById('root') as HTMLDivElement;

createRoot(root).render(
   // <React.StrictMode>
      <Provider store={store}>
         <Dispenser/>
      </Provider>
   // </React.StrictMode>
)