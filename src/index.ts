import React from "react";
import { createRoot } from "react-dom/client";
import "./styles/main.scss";

const root = createRoot(document.getElementById("app")!);

root.render(
  <>
    <TimePeriodsBlock />
    <TimePeriodsBlock />
  </>
);
