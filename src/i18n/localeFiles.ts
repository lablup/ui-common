/** `./locales/ko-KR.json` → `ko-KR`. */
export function localeOfPath(path: string): string {
  return path.replace(/^.*\//, "").replace(/\.json$/, "");
}
