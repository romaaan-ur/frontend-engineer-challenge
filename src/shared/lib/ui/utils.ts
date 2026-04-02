import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"


/**
 * cn helper for merge tailwind classes
 * @param inputs classnames as array
 * @returns 
 */

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}