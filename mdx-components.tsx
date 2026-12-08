import type { MDXComponents } from "mdx/types";
import { IndexRows } from "@/components/product/content";
import { Callout, Figure, Placeholder } from "@/components/ui/system";
import {
  ApiFields,
  CodeSample,
  CodeTabs,
  ErrorCodes,
  ResponseExample,
} from "@/components/product/doc-examples";

export const mdxComponents: MDXComponents = {
  Steps: IndexRows,
  ApiFields,
  Callout,
  CodeSample,
  CodeTabs,
  ErrorCodes,
  Figure,
  Placeholder,
  ResponseExample,
};

export function useMDXComponents(components: MDXComponents = {}): MDXComponents {
  return { ...mdxComponents, ...components };
}
