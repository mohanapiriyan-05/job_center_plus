import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { GoogleOAuthProvider } from "@react-oauth/google";

import App from "./App";
import "./index.css";
import "./i18n";

ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <React.StrictMode>

    <GoogleOAuthProvider
      clientId="602806926569-ohmmn2fu310npu17tbaeuj5fa5ej6851.apps.googleusercontent.com"
    >

      <BrowserRouter>
        <App />
      </BrowserRouter>

    </GoogleOAuthProvider>

  </React.StrictMode>
);