import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const customTwMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        "mid",
        "button",
        "subtitle",
        "default-button",
        "footnote",
        "caption",
        "title",
        "tag",
        "h2",
        "large",
        "h1",
        "title-semibold",
        "small",
        "h3",
        "title-medium",
      ],
    },
  },
});

/**
 * cn helper for merge tailwind classes
 * @param inputs classnames as array
 * @returns
 */

export function cn(...inputs: ClassValue[]) {
  return customTwMerge(clsx(inputs));
}
