import { VariantButton } from "./button-patterns";

<VariantButton variant="secondary">Save</VariantButton>;

// @ts-expect-error A single finite variant replaces the two boolean props.
<VariantButton variant="primary" primary secondary>
  Save
</VariantButton>;
