// Stand-in for next/navigation: no query string is available here, so useSearchParams returns an empty one.
export function useSearchParams() { return new URLSearchParams(''); }
