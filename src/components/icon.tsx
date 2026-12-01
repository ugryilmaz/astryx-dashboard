import type { ComponentProps } from "react";

export {
  HomeIcon,
  MagnifyingGlassIcon as SearchIcon,
} from "@heroicons/react/24/outline";

export function AstryxMarkIcon(props: ComponentProps<"svg">) {
  return (
    <svg fill="none" viewBox="0 0 24 24" {...props}>
      <path
        fill="currentColor"
        d="M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm10 0h6v6h-6z"
      />
      <path
        d="M10 10h4v4h-4z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}
