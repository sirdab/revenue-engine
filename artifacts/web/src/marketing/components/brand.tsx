// The marks that are not in the icon set. The Sirdab symbol is a trademark
// (TRADEMARKS.md): a fork that is distributed or hosted replaces it here.

const SIRDAB_SYMBOL =
  "M330.04,88.118L182.961,3.205c-7.401-4.274-16.52-4.274-23.921,0L11.958,88.127C4.559,92.399,0,100.294,0,108.838v169.845c0,8.543,4.558,16.438,11.956,20.71l147.075,84.913c7.4,4.273,16.518,4.274,23.918.001l147.095-84.924c7.398-4.273,11.955-12.167,11.955-20.71v-25.685l-34.2-19.741-.02.01.016,32.573c.002,4.275-2.278,8.225-5.98,10.362l-124.847,72.077c-3.7,2.136-8.259,2.136-11.959,0l-28.221-16.298,124.854-72.078c7.398-4.273,11.955-12.167,11.955-20.71v-25.685l-34.2-19.741v32.588c0,4.272-2.279,8.219-5.978,10.356l-124.844,72.079c-3.699,2.135-8.257,2.135-11.956,0l-28.222-16.29,124.842-72.079c7.4-4.272,11.958-12.168,11.958-20.712v-25.683l-34.14-19.711v32.575c0,4.279-2.286,8.231-5.995,10.365l-130.865,75.494-.03.02.029-151.059c0-4.286,2.288-8.247,6-10.39l124.801-72.055c3.713-2.144,8.287-2.144,12,0l124.781,72.064c3.712,2.144,5.999,6.105,5.999,10.392v72.036l.02.01,34.2,19.741v-104.665c0-8.545-4.559-16.441-11.96-20.713Z";

/**
 * The Sirdab symbol, drawn inline so it paints with the first byte of HTML.
 * As it stands it is the app icon: white on a Sirdab Blue square. `bare` is
 * the symbol alone, in the text colour, for beside the product name.
 */
export function BrandMark({ className, bare = false }: { className?: string; bare?: boolean }) {
  if (bare) {
    return (
      <svg className={className} viewBox="0 0 342 387.511" fill="currentColor" aria-hidden="true" focusable="false">
        <path d={SIRDAB_SYMBOL} />
      </svg>
    );
  }
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <rect width="32" height="32" fill="#2260F8" />
      <path fill="#fff" transform="translate(8.28 7.25) scale(.04516)" d={SIRDAB_SYMBOL} />
    </svg>
  );
}

export function GitHubMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.11.79-.25.79-.56v-2c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.19-1.49 3.15-1.18 3.15-1.18.63 1.58.24 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.68.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}
