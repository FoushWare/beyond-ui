import { createRoot } from "react-dom/client";
import { AmbiguousButton } from "./ambiguous-button";
import { ThinButton, VariantButton } from "./button-patterns";

document.querySelector("main")?.addEventListener("submit", (event) => {
  if (!(event.target instanceof HTMLFormElement)) return;
  event.preventDefault();
  const count = event.target.querySelector("output");
  if (count) count.value = String(Number(count.value) + 1);
});

createRoot(document.getElementById("boolean-example")!).render(
  <>
    <AmbiguousButton primary secondary>
      Save
    </AmbiguousButton>
    <VariantButton variant="secondary">Save</VariantButton>
  </>,
);

createRoot(document.getElementById("react-examples")!).render(
  <>
    <form aria-label="Thin React wrapper">
      <ThinButton type="submit">Save</ThinButton>
      <output aria-label="Submit count">0</output>
    </form>
    <form aria-label="Variant and children">
      <VariantButton type="submit" variant="primary">
        <span>Save</span>
      </VariantButton>
      <output aria-label="Submit count">0</output>
    </form>
  </>,
);
