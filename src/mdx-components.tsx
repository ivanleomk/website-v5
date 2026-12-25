import type { MDXComponents } from "mdx/types";
import { Sidenote } from "@/components/sidenote";

// Required by @next/mdx — defines global MDX component overrides
export function useMDXComponents(
  components: MDXComponents
): MDXComponents {
  return {
    Sidenote,
    ...components,
  };
}
