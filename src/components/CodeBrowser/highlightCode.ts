import path from "path";
import {
  bundledLanguages,
  codeToHtml,
  type BundledLanguage,
  type ShikiTransformer,
} from "shiki";

// Keep in sync with the rehype-pretty-code theme option in next.config.ts
const themes = {
  light: "github-light-default",
  dark: "github-dark-default",
};

// Produces the parts of rehype-pretty-code's markup that the Shiki styles in
// style.scss and the block layout rely on
const matchMdxMarkup: ShikiTransformer = {
  code(node) {
    node.properties["data-theme"] = Object.values(themes).join(" ");
    node.properties.style = "display: grid;";
  },
  line(node) {
    // Lines without content would otherwise collapse in the grid layout
    if (node.children.length === 0) {
      node.children.push({ type: "text", value: " " });
    }
  },
};

const isBundledLanguage = (lang: string): lang is BundledLanguage =>
  Object.hasOwn(bundledLanguages, lang);

/**
 * Highlights code with the same themes as the code blocks in MDX articles. The
 * language is inferred from the file extension, falling back to plain text.
 */
const highlightCode: (filename: string, code: string) => Promise<string> = (
  filename,
  code,
) => {
  const extension = path.extname(filename).slice(1).toLowerCase();
  return codeToHtml(code.trimEnd(), {
    lang: isBundledLanguage(extension) ? extension : "text",
    themes,
    defaultColor: false,
    transformers: [matchMdxMarkup],
  });
};

export default highlightCode;
