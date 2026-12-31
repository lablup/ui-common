/**
 * ui-common's copy of Astryx's FileInput: the trigger button, not the hidden
 * file input, carries what describes and focuses the control. Not exported as
 * is: `@lablup/ui-common/FileInput` is the Form.Item wrapper in
 * src/formControls/FileInput, which renders this.
 */
export { FileInput } from "./FileInput";
export type {
  FileInputProps,
  FileInputSize,
  FileInputStatus,
  FileInputStatusType,
} from "./FileInput";
