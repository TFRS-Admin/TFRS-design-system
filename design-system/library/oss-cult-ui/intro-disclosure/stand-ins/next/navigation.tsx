// Stand-in for next/navigation (this viewer is not a Next.js app).
export const usePathname = () => "/";
export const useRouter = () => ({ push() {}, replace() {}, back() {}, refresh() {}, prefetch() {} });
export const useSearchParams = () => new URLSearchParams();
