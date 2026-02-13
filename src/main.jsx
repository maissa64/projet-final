import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import "./App.css";
import "leaflet/dist/leaflet.css";
import { PropertyProvider } from "./context/PropertyContext.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
    <AuthProvider>
        <PropertyProvider>
            <App />
        </PropertyProvider>
    </AuthProvider>
);