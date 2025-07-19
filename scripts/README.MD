# Refactor Documentation

### check-db-integrity.js

| OG Code:                                                  | Action:                                         | Line: |
| :-------------------------------------------------------- | :---------------------------------------------- | :---: |
| **import** fs from "fs";                                  | Import Statements                               |   1   |
| **import** path from "path";                              | •                                               |   2   |
| **import** { fileURLToPath } from "url";                  | •                                               |   3   |
|                                                           | _setup ES Module compatibility_                 |   4   |
| const **\_\_filename** = fileURLToPath (import.meta.url); | Computes the current file's path and directory  |   5   |
| const **\_\_dirname** = path.dirname(\_\_filename);       | Defines and points to the project root.         |   6   |
| •                                                         | •                                               |   7   |
| const **ROOT**: = path.resolve(\_\_dirname, "..");        | Points to the "project root"                    |   8   |
| •                                                         | (one level up from where this script lives)     |   9   |
| const **allowedFiles** = ["app.js", "dbSetup.js"];        | These files will be skipped.                    |  10   |
| •                                                         | •                                               |  11   |
| const **forbiddenPatterns** = [                           | An array of regular expressions                 |  12   |
| ---- /setupDatabase\s\*\(/,                               | things you don't want anywhere                  |  13   |
| ---- /new\s+Database\s\*\(/,                              | else in your project.                           |  14   |
| ---- /pg-promise/,                                        | •                                               |  15   |
| ---- /pgp\(/,                                             | •                                               |  16   |
| ---- /require\(['"]pg-promise['"]\)/,                     | •                                               |  17   |
| ];                                                        | •                                               |  18   |
| •                                                         | •                                               |  19   |
| const **excludedDirs** = [                                | These folders will not be investigated.         |  20   |
| ---- "node_modules",                                      | •                                               |  21   |
| ---- "scripts",                                           | •                                               |  22   |
| ---- "test"                                               | •                                               |  23   |
| ];                                                        | •                                               |  24   |
| •                                                         | •                                               |  25   |
| function **getAllJsFiles**(dir, fileList = []) {          | For each entry:                                 |  26   |
| ---- const files = fs.readdirSync(dir);                   | ---- If the file is a directory and not in      |  27   |
| ---- files.forEach((file) => {                            | ---- excludedDirs, recurse into it.             |  29   |
| -------- const fullPath = path.join (dir, file);          | •                                               |  30   |
| -------- const stat = fs.statSync(fullPath);              | •                                               |  31   |
| -------- if (stat.isDirectory()) {                        | •                                               |  32   |
| ------------ if (!excludedDirs.includes(file)) {          | •                                               |  33   |
| ---------------- getAllJsFiles(fullPath, fileList);       | •                                               |  34   |
| ------------ }                                            | •                                               |  35   |
| -------- } else if (file.endsWith(".js") &&               | •                                               |  36   |
| -------- !allowedFiles.includes(file)) {                  | •                                               |  37   |
| ------------ fileList.push(fullPath);                     | •                                               |  38   |
| -------- }                                                | •                                               |  39   |
| ---- });                                                  | •                                               |  40   |
| ---- return fileList;                                     | •                                               |  41   |
| }                                                         | •                                               |  42   |
| •                                                         | •                                               |  43   |
| const **jsFiles** = getAllJsFiles(ROOT);                  | Runs getAllJsFiles                              |  44   |
| •                                                         | •                                               |  45   |
| let **forbiddenFound** = false;                           | Set to exit with code 0                         |  46   |
| •                                                         | •                                               |  47   |
| **jsFilesforEach**((file) => {                            | Strips comments, ensuring false positives in    |  48   |
| ---- let content = fs.readFileSync (file, "utf8");        | commented code don't count. (regex patterns)    |  49   |
| ---- content = content                                    | •                                               |  50   |
| -------- .replace(/\/\/.\*$/gm, "")                       | •                                               |  51   |
| -------- .replacereplace(/\/\*[\s\S]\*?\*\//g, "");       | •                                               |  52   |
| ---- forbiddenPatterns.forEach((pattern) = > {            | Logs an error (documenting the offending file)  |  53   |
| -------- if (pattern.test(content)) {                     | for each file violating any of the forbidden    |  54   |
| ------------ console.error(`Forbidden DB connection)      | patterns.                                       |  55   |
| ------------ found in: ${file}`);                         | •                                               |  56   |
| ------------ forbiddenFound = true;                       | •                                               |  57   |
| -------- }                                                | •                                               |  58   |
| ----});                                                   | •                                               |  59   |
| });                                                       | •                                               |  60   |
| •                                                         | •                                               |  61   |
| let **singletonViolation** = forbiddenFound;              | Check true or false.                            |  62   |
| •                                                         | _if (TRUE):_                                    |  63   |
| if(singetonViolation) {                                   | exits with code 1, signaling failure to CI      |  64   |
| ---- process.exit(1);                                     | pipelines or npm scripts.                       |  65   |
| } else {                                                  | _if (FALSE):_                                   |  66   |
| ---- console.log("DB singleton and connection             | prints a success message and exits with code 0. |  67   |
| checks passed.")                                          | •                                               |  68   |

---

---

### TL;DR:

“lint"/validation walks the whole project (excluding test, scripts, and node_modules) reads every .js file except app.js and dbSetup.js, which have been explicitly allowed, strips out comments, and looks for any code that (re)connects to the database– enforcing a singleton DB-connection pattern. If it finds any violations, it fails fast with an error and exit code 1.
Ensures architectural consistency by preventing scattered database connections.

---

---

### Refactor check-db-integrity.js Notes
