import { createRoot } from "react-dom/client";
import { renderFoundationStatus } from "@beyond-ui/ui";
import "@beyond-ui/ui/styles.css";

const root = document.getElementById("root");
if (!root) throw new Error("Missing application mount point.");

createRoot(root).render(
  <main>
    <h1>Beyond UI reference</h1>
    <a href="#foundation">Foundation status</a>
    <section id="foundation" aria-label="Foundation status">
      {renderFoundationStatus()}
    </section>
  </main>,
);
