import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { EmployeesProvider } from "./context/EmployeesContext.jsx";
import "./index.css";
import "leaflet/dist/leaflet.css";
import "./leafletFix.js";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <EmployeesProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </EmployeesProvider>
  </React.StrictMode>
);
