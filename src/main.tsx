import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router-dom";
import { router } from "./router";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <div className="w-100 h-100 d-flex d-justify-center d-align-center">
      <div className="main-box">
        <RouterProvider router={router} />
      </div>
    </div>
  </StrictMode>
);
