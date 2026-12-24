import {
  useClipboard as useAstryxClipboard,
  type UseClipboardOptions,
  type UseClipboardReturn,
} from "@astryxdesign/core/hooks";
import { useCallback } from "react";

import { hasClipboardApi, useCopyCommand } from "./copyCommand";

export type { UseClipboardOptions, UseClipboardReturn };

/**
 * Astryx's `useClipboard`, which also copies where the browser has no
 * Clipboard API (a page served over http): there it runs the browser's copy
 * command. The API is Astryx's, unchanged.
 */
export function useClipboard(options: UseClipboardOptions = {}): UseClipboardReturn {
  const { copy: copyWithApi, isCopied: isCopiedWithApi } = useAstryxClipboard(options);
  const { copy: copyWithCommand, isCopied: isCopiedWithCommand } =
    useCopyCommand(options);

  const copy = useCallback(
    async (text: string) =>
      hasClipboardApi() ? copyWithApi(text) : copyWithCommand(text),
    [copyWithApi, copyWithCommand],
  );

  return { copy, isCopied: isCopiedWithApi || isCopiedWithCommand };
}
