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
      /* 🌟 Direct ID-ku pathila Environment Variable-ah maathiyachu */
      clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}
    >

      <BrowserRouter>
        <App />
      </BrowserRouter>

    </GoogleOAuthProvider>

  </React.StrictMode>
);