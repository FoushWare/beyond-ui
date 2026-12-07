# Repository instructions

- Track foundation work under issue #1. M00 implementation covers #9–#14 and follows the approved architecture in issue #8.
- Keep the workspace small. Use the exact Node and pnpm versions from the repository, exact direct dependency pins, and one committed lockfile. Verify engines and peers when changing versions.
- Keep the public contract at the ESM root and the explicit CSS subpath. Externalize React and its runtime subpaths. Validate published layout with a tarball installed outside the workspace.
- Use the README commands and record the actual command, result, test count and any limitation. Check affected entry points before requesting review.
- Keep M00 to the foundation and neutral fixtures. Actual design tokens, ThemeProvider, Typography, Button, production examples and video work are outside its scope. Follow the later acceptance gates in the README only after approval for the applicable milestone.
- Leave the implementation available for independent manual Claude Code review. Keep the automated reviewer disabled and omit review labels. Obtain explicit approval before merging, closing the milestone or beginning M01. Leave draft PR #44 and its probe branch alone.
