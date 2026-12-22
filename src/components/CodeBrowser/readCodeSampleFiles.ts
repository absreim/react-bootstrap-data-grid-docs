import path from "path";
import fs from "node:fs/promises";

export interface CodeSampleFile {
  // File name relative to the code sample directory, e.g. "index.tsx"
  name: string;
  // Contents of the file, decoded as UTF-8 text
  content: string;
}

/**
 * Reads every file directly inside a code sample directory and returns
 * their names and text contents, sorted by name.
 *
 * Intended to run at build time on the server (it uses the Node fs module),
 * in the same way as getCodeSampleParams. Subdirectories are skipped, and
 * every file is assumed to be human-readable text, such as .ts or .tsx.
 */
const readCodeSampleFiles: (
  dirPath: string,
) => Promise<CodeSampleFile[]> = async (dirPath) => {
  const entries = await fs.readdir(dirPath, { withFileTypes: true });
  const filenames = entries
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b));

  return Promise.all(
    filenames.map(async (name) => ({
      name,
      content: await fs.readFile(path.join(dirPath, name), "utf-8"),
    })),
  );
};

export default readCodeSampleFiles;
