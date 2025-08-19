import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./global.css"
import { App } from "./App.tsx";
import { LayoutPadrao } from "./layouts/layoutPadrao.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <LayoutPadrao>
      <App />
    </LayoutPadrao>
  </StrictMode>
);
