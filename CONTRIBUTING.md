# Contribution Guide

This repo contains the documentation site for react-bootstrap-data-grid. The data grid component itself is in a
[separate repo](https://github.com/absreim/react-bootstrap-data-grid).

## The `generated` directory

The API reference pages of the site (`/docs/ref/...`) are not written by hand. They are built from the types and TSDoc
comments in the react-bootstrap-data-grid packages installed in `node_modules`. The `generated` directory contains
everything involved in that process:

| Path                                               | Purpose                                                                                                                                                                      | Maintained by            |
| -------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| `community/api-extractor.json`                     | [API Extractor](https://api-extractor.com) configuration for the community package                                                                                           | Hand                     |
| `pro/api-extractor.json`                           | API Extractor configuration for the pro package                                                                                                                              | Hand                     |
| `community/package`, `pro/package`                 | Symlinks to the installed packages in `node_modules`                                                                                                                         | Hand                     |
| `api-extractor-model/community/doc-model.api.json` | API Extractor's description of the public API of the community package                                                                                                       | `extract:api` script     |
| `api-extractor-model/pro/doc-model.api.json`       | API Extractor's description of the public API of the pro package                                                                                                             | `extract:api:pro` script |
| `reference/model.json`                             | A simplified model that combines the two files above. This is the only file in the directory that the site itself uses. Code in `src` imports it via the `@generated` alias. | `build:ref:doc` script   |

Do not edit the files maintained by scripts, because the changes will be lost the next time the scripts run. To change
the text of a reference page, edit the corresponding TSDoc comment in the main repo instead.

All of these files are checked into version control. Building the site does not run the scripts, so the reference pages
only change when the regenerated files are committed.

### Updating the reference pages

Regenerate the files after installing a different version of the react-bootstrap-data-grid packages:

```bash
npm run extract:api
npm run extract:api:pro
npm run build:ref:doc
npm run prettify
```

- The order matters. `build:ref:doc` reads the output of the two `extract` scripts.
- `build:ref:doc` runs a TypeScript file directly with Node.js, which requires version 22.18 or later. Older versions may
  fail with the error _Cannot use import statement outside a module_.
- The scripts do not format their output the way Prettier does. Skipping `prettify` causes thousands of lines of
  formatting changes to show up in the diff.

### Why the symlinks are needed

The API Extractor configurations refer to the packages via the `package` symlinks. Do not replace them with direct
`node_modules` paths. TypeScript treats relative imports between files under `node_modules` as external, which causes
API Extractor to report success while producing a model with no members.
