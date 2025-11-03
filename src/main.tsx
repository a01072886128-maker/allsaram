import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./style.css";
//응애
ReactDOM.createRoot(document.getElementById("app") as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
