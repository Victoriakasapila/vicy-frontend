import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";

const rootEl = document.getElementById("root");

if (!rootEl) {
  document.body.insertAdjacentHTML(
    "beforeend",
    '<p style="padding:2rem;color:#ffb3bc;font-family:system-ui,sans-serif">Portfolio error: missing #root element in index.html.</p>'
  );
} else {
  createRoot(rootEl).render(
    <StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </StrictMode>
  );
}
