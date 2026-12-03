import { type ClassValue, clsx } from "clsx";

const cx = (...inputs: ClassValue[]) => clsx(inputs);
const cn = cx;

export { cn, cx };
