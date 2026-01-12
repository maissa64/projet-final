import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import "leaflet/dist/leaflet.css";
import { PropertyProvider } from "./context/PropertyContext";


ReactDOM.createRoot(document.getElementById("root")).render(
<PropertyProvider>
<App />
</PropertyProvider>
);