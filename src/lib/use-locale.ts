import { usePathname } from "next/navigation";
import { localeFromPath } from "@/lib/i18n";

// The language always follows the address: /en/… is English, everything else German.
// DE/EN swaps the address with history.replaceState, which Next.js passes on to usePathname,
// so every component re-renders in the other language without loading a new page.
export function useLocale() {
  return localeFromPath(usePathname());
}
