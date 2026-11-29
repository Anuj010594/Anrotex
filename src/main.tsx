import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import "./components/service-studio.css";
import App from "./App";

const app = (
  <BrowserRouter future={{ v7_startTransition: true }}>
    <App />
  </BrowserRouter>
);

const root = document.getElementById("root")!;

if (root.hasChildNodes()) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
