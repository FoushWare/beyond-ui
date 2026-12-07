import type { ReactElement } from "react";
import { createRoot } from "react-dom/client";
import { renderFoundationStatus } from "@beyond-ui/ui";
import "@beyond-ui/ui/styles.css";

const status: ReactElement = renderFoundationStatus();
// @ts-expect-error The public fixture accepts no arguments.
renderFoundationStatus("unexpected");

createRoot(document.getElementById("root")!).render(status);
