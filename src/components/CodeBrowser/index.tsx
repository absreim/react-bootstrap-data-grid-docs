import { FC } from "react";
import CodeTabs from "./CodeTabs";
import highlightCode from "./highlightCode";
import { CodeSampleFile } from "./readCodeSampleFiles";

export interface CodeBrowserProps {
  files: CodeSampleFile[];
}

/**
 * Displays the files of a code sample, as returned by readCodeSampleFiles, with
 * one tab per file. This is a server component, so that highlighting happens at
 * build time and Shiki is not sent to the browser.
 */
const CodeBrowser: FC<CodeBrowserProps> = async ({ files }) => {
  const highlightedFiles = await Promise.all(
    files.map(async ({ name, content }) => ({
      name,
      html: await highlightCode(name, content),
    })),
  );

  return <CodeTabs files={highlightedFiles} />;
};

export default CodeBrowser;
