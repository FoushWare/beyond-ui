import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { renderFoundationStatus } from "../packages/ui/src/index";

afterEach(cleanup);

test("renders the foundation status as a paragraph", () => {
  render(renderFoundationStatus());
  const status = screen.getByRole("paragraph");
  expect(status.textContent).toBe("Beyond UI foundation is ready.");
  expect(status.className).toBe("beyond-ui-foundation-status");
});
