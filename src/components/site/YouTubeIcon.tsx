/**
 * YouTube's play-button logo: the red rounded rectangle (#FF0000) with the
 * white triangle, in its own 28:20 proportions. Sized by `width` (any CSS
 * length, inline so it needs no new utility classes); the height follows.
 */
export function YouTubeIcon({
  width,
  className = "",
}: {
  width: number | string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 28 20"
      aria-hidden
      focusable="false"
      style={{ width, height: "auto" }}
      className={className}
    >
      <path
        fill="#FF0000"
        d="M27.4 3.12A3.5 3.5 0 0 0 24.93.65C22.75.06 14 .06 14 .06s-8.75 0-10.93.59A3.5 3.5 0 0 0 .6 3.12C0 5.3 0 10 0 10s0 4.7.6 6.88a3.5 3.5 0 0 0 2.47 2.47c2.18.59 10.93.59 10.93.59s8.75 0 10.93-.59a3.5 3.5 0 0 0 2.47-2.47C28 14.7 28 10 28 10s0-4.7-.6-6.88Z"
      />
      <path fill="#fff" d="m11.2 14.3 7.27-4.3-7.27-4.3v8.6Z" />
    </svg>
  );
}
