/** Article column width in pixels: 45rem. */
const COLUMN_WIDTH = 720;

/** Image props that fill the article column without enlarging a small image. */
export function nativeSizeLimit(width: number) {
  return {
    sizes: `(min-width: 50rem) ${Math.min(width, COLUMN_WIDTH)}px, 92vw`,
    style: { maxWidth: width },
  };
}
