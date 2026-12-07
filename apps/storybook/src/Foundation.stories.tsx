import type { Meta, StoryObj } from "@storybook/react-vite";
import { renderFoundationStatus } from "@beyond-ui/ui";
import "@beyond-ui/ui/styles.css";

const meta = { title: "Foundation/Smoke" } satisfies Meta;
export default meta;

export const Default: StoryObj<typeof meta> = {
  render: () => (
    <main>
      <h1>Foundation smoke</h1>
      {renderFoundationStatus()}
    </main>
  ),
};
