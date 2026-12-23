import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "../css/bootstrap.min.css";
import "../css/bootstrap-icons.css";
import "./gallery.css";
import "./app.css";
import App from "./App";
import { legacyTarget } from "./pages";

const target = legacyTarget(window.location.hash);
if (target) window.history.replaceState(null, "", target);
window.addEventListener("hashchange", () => {
    const path = legacyTarget(window.location.hash);
    if (path) window.location.replace(path);
});

ReactDOM.createRoot(document.getElementById("root")!).render(
    <React.StrictMode>
        <BrowserRouter><App /></BrowserRouter>
    </React.StrictMode>
);
