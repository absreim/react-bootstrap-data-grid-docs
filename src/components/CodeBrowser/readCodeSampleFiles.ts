import path from "path";
import fs from "node:fs/promises";

export interface CodeSampleFile {
  // File name relative to the code sample directory, e.g. "index.tsx"
  name: string;
  // Contents of the file, decoded as UTF-8 text
  content: string;
}

const ENTRY_POINT = "index.tsx";

const compareFilenames: (a: string, b: string) => number = (a, b) => {
  if (a === ENTRY_POINT) return -1;
  if (b === ENTRY_POINT) return 1;
  return a.localeCompare(b);
};

/**
 * Reads every file directly inside a code sample directory and returns
 * their names and text contents. Files are sorted by name, except that index.tsx
 * comes first because it is the entry point of the sample.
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
    .sort(compareFilenames);

  return Promise.all(
    filenames.map(async (name) => ({
      name,
      content: await fs.readFile(path.join(dirPath, name), "utf-8"),
    })),
  );
};

export default readCodeSampleFiles;
