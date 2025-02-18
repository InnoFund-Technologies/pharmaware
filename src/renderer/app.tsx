import * as React from "react";
import { Provider } from "react-redux";
import Dispenser from "./layout";
import store from "./redux/store";

export function Login() {
  return (
    <React.StrictMode>
      <Provider store={store}>
        <Dispenser />
      </Provider>
    </React.StrictMode>
  );
}
