import { defineMessages } from "../../i18n/defineMessages";

export const codeEditorMessages = defineMessages({
  "uic.CodeEditor.escapeHint": {
    defaultMessage: "Press Escape then Tab to move focus out of the editor.",
    description:
      "Screen-reader-only hint on an editable code editor. Tab indents the code, so this tells keyboard users the two-key sequence that moves focus out of the editor.",
  },
});
