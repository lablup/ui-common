/**
 * CodeBlock, Astryx's with one change: Copy also works where the browser has
 * no Clipboard API (a page served over http). Astryx's Copy cannot be given
 * another way to write, so there this renders its own in the same place,
 * through `endContent`. With the Clipboard API it is Astryx's, untouched.
 */
import {
  CodeBlock as AstryxCodeBlock,
  type CodeBlockProps,
} from "@astryxdesign/core/CodeBlock";
import { useTranslator } from "@astryxdesign/core/i18n";
import { Icon } from "@astryxdesign/core/Icon";
import { IconButton } from "@astryxdesign/core/IconButton";
import { themeProps } from "@astryxdesign/core/utils";

import { compiledStyles } from "../../forks/compiled";
import { useCopyCommand, useHasClipboardApi } from "../../hooks/copyCommand";

export type { CodeBlockProps };

/**
 * Astryx's own compiled style of its Copy: the syntax theme's comment colour,
 * in Astryx's layer, so a theme rule for the button still wins. The test that
 * compares the two buttons fails when an Astryx bump changes it.
 */
const styles = compiledStyles({ copyButton: { kMwMTN: "x1mjzq1q", $$css: true } });

export function CodeBlock(props: CodeBlockProps) {
  const hasClipboardApi = useHasClipboardApi();
  const { code, endContent, hasCopyButton = true, onCopy, onCopyError } = props;
  if (hasClipboardApi || !hasCopyButton) return <AstryxCodeBlock {...props} />;
  return (
    <AstryxCodeBlock
      {...props}
      hasCopyButton={false}
      endContent={
        <>
          {endContent}
          <CopyCommandButton code={code} onCopy={onCopy} onCopyError={onCopyError} />
        </>
      }
    />
  );
}

/** Astryx's Copy (icon, names, announcements) over the copy command. */
function CopyCommandButton({
  code,
  onCopy,
  onCopyError,
}: Pick<CodeBlockProps, "code" | "onCopy" | "onCopyError">) {
  const t = useTranslator();
  const { copy, isCopied, isFailed } = useCopyCommand({
    announce: t("@astryx.codeBlock.copied"),
    announceFailure: t("@astryx.codeBlock.copyFailed"),
  });
  const idleLabel = t("@astryx.codeBlock.copyCode");
  const failedLabel = t("@astryx.codeBlock.copyFailed");
  return (
    <IconButton
      variant="ghost"
      size="sm"
      icon={
        <Icon
          icon={isFailed ? "close" : isCopied ? "check" : "copy"}
          size="sm"
          color="inherit"
        />
      }
      tooltip={isFailed ? failedLabel : idleLabel}
      label={
        isFailed ? failedLabel : isCopied ? t("@astryx.codeBlock.copied") : idleLabel
      }
      onClick={(event) => {
        // Copying does not toggle a collapsible header.
        event.stopPropagation();
        if (copy(code)) onCopy?.();
        else onCopyError?.(new Error("The browser did not copy the text."));
      }}
      xstyle={styles.copyButton}
      {...themeProps("code-block-copy-button")}
    />
  );
}
