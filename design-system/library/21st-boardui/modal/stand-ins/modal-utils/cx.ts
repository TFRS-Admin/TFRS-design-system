// Stand-in for the helper missing from the download.
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
export const cx = (...a: ClassValue[]) => twMerge(clsx(a));
export function sortCx<T extends Record<string, any>>(o: T): T { return o; }
