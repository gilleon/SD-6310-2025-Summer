# Refactor Documentation

### check-db-integrity.js

| OG Code:                                                  | Action:                                         | Line: |
| :-------------------------------------------------------- | :---------------------------------------------- | :---: |
| **import** fs from "fs";                                  | Import Statements                               |   1   |
| **import** path from "path";                              | •                                               |   2   |
| **import** { fileURLToPath } from "url";                  | •                                               |   3   |
| •                                                         | _setup ES Module compatibility_                 |   4   |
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
| -------- .replace(/\/\*[\s\S]\*?\*\//g, "");              | •                                               |  52   |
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
| if(singletonViolation) {                                  | exits with code 1, signaling failure to CI      |  64   |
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

❌✅

### Refactor check-db-integrity.js Notes

| OG Code:                                                                   | Refactored? | Action:                               | Line: |
| :------------------------------------------------------------------------- | :---------: | :------------------------------------ | :---: |
| **import** fs from "fs";                                                   |     ❌      | Import statements                     |   1   |
| **import** path from "path";                                               |     ❌      | Change unnecessary                    |   2   |
| **import** { fileURLToPath } from "url";                                   |     ❌      | •                                     |   3   |
| •                                                                          |      •      | •                                     |   4   |
| const **getRootOfProject** = () => {                                       |     ✅      | Gets the root of the project.         |   5   |
| ---- const \_\_filename = fileURLToPath(import.meta.url);                  |     ✅      | Combines the results of 3             |   6   |
| ---- const **dirname = path.dirname(**filename);                           |     ✅      | variables into one function           |   7   |
| ---- return path.resolve(\_\_dirname, "..");                               |     ✅      | with a clear name.                    |   8   |
| };                                                                         |     ✅      | •                                     |   9   |
| •                                                                          |      •      | •                                     |  10   |
| const **projectRoot** = getRootOfProject();                                |     ✅      | Returns the root of the project.      |  11   |
| •                                                                          |      •      | •                                     |  12   |
| const **allowedFiles** = [                                                 |     ❌      | •                                     |  13   |
| ---- "app.js",                                                             |     ❌      | •                                     |  14   |
| ---- "dbSetup.js"                                                          |     ❌      | •                                     |  15   |
| ];                                                                         |     ❌      | •                                     |  16   |
| •                                                                          |      •      | •                                     |  17   |
| const **excludedDirs** = [                                                 |     ❌      | •                                     |  18   |
| ---- "node_modules",                                                       |     ❌      | •                                     |  19   |
| ---- "scripts",                                                            |     ❌      | •                                     |  20   |
| ---- "test"                                                                |     ❌      | •                                     |  21   |
| ];                                                                         |     ❌      | •                                     |  22   |
| •                                                                          |      •      | •                                     |  23   |
| const **forbiddenPatterns** = [                                            |     ❌      | •                                     |  24   |
| ---- /setupDatabase\s\*\(/,                                                |     ❌      | •                                     |  25   |
| ---- /new\s+Database\s\*\(/,                                               |     ❌      | •                                     |  26   |
| ---- /pg-promise/,                                                         |     ❌      | •                                     |  27   |
| ---- /pgp\(/,                                                              |     ❌      | •                                     |  28   |
| ---- /require\(['"]pg-promise['"]\)/,                                      |     ❌      | •                                     |  29   |
| ];                                                                         |     ❌      | •                                     |  30   |
| •                                                                          |      •      | •                                     |  31   |
| const **isExcludedDir** = dirName => excludedDirs.includes(dirName);       |     ✅      | For fluidity of reading               |  32   |
| const **isAcceptedDir** = dirName => !isExcludedDir(dirName);              |     ✅      | Extracted from the OG Code,           |  33   |
| const **isCandidateJsFile** = fileName =>                                  |     ✅      | "getAllJsFiles", and turned into      |  34   |
| - fileName.endsWith(".js") && !allowedFiles.includes(fileName);            |     ✅      | short, independent functions          |  35   |
| •                                                                          |      •      | •                                     |  36   |
| function **getAllJsFiles**(dir, fileList = []) {                           |     ❌      | Altered for fluidity of reading.      |  37   |
| ---- for (const dirPath of fs.readdirSync(dir, { withFileTypes: true })) { |     ✅      | •                                     |  38   |
| -------- const { name } = dirPath;                                         |     ✅      | Get the directory path                |  39   |
| -------- const fullPath = path.join(dir, dirPath.name);                    |     ✅      | •                                     |  40   |
| •                                                                          |      •      | •                                     |  41   |
| -------- if (dirPath.isDirectory()) {                                      |     ✅      | if the directory is a folder...       |  42   |
| •                                                                          |      •      | •                                     |  43   |
| ------------ if (isAcceptedDir(name)) {                                    |     ✅      | and not excluded...                   |  44   |
| ---------------- getAllJsFiles(fullPath, fileList);                        |     ✅      | recursively retrieve the files        |  45   |
| ------------ }                                                             |     ✅      | and check for forbidden content.      |  46   |
| •                                                                          |      •      | •                                     |  47   |
| ------------ continue;                                                     |     ✅      | otherwise, move on                    |  48   |
| -------- }                                                                 |     ✅      | without adding to fileList            |  49   |
| •                                                                          |      •      | •                                     |  50   |
| -------- if (isCandidateJsFile(name)) {                                    |     ✅      | if file qualifies (".js" & allowed)   |  51   |
| ------------ fileList.push(fullPath);                                      |     ✅      | add path to fileList.                 |  52   |
| -------- }                                                                 |     ✅      | •                                     |  53   |
| ----}                                                                      |     ✅      | •                                     |  54   |
| •                                                                          |      •      | •                                     |  55   |
| ---- return fileList;                                                      |     ❌      | •                                     |  56   |
| }                                                                          |     ❌      | •                                     |  57   |
| •                                                                          |      •      | •                                     |  58   |
| function **hasForbiddenPattern**(filePath) {                               |     ✅      | Split jsFiles.forEach...              |  59   |
| ---- const content = fs                                                    |     ✅      | into an easily understood function    |  60   |
| -------- .readFileSync(filePath, "utf8")                                   |     ✅      | putting the job description           |  61   |
| -------- .replace(/\/\/.\*$/gm, "")                                        |     ✅      | at the top.                           |  62   |
| -------- .replace(/\/\*[\s\S]\*?\*\//g, "");                               |     ✅      | same comment stripping,               |  63   |
| •                                                                          |      •      | •                                     |  64   |
| ---- return forbiddenPatterns.some(pattern => pattern.test(content));      |     ✅      | same test,                            |  65   |
| }                                                                          |     ✅      | bundled up for fluidity of reading.   |  66   |
| •                                                                          |      •      | •                                     |  67   |
| const **jsFiles** = getAllJsFiles(projectRoot);                            |     ✅      | Updated "ROOT" to "projectRoot"       |  68   |
| let **forbiddenFound** = false;                                            |     ✅      | Single occurance rather than two.     |  69   |
| •                                                                          |      •      | •                                     |  70   |
| **for (const file of jsFiles)** {                                          |     ✅      | Checks the results of jsFiles for     |  71   |
| ---- if(hasForbiddenPattern(file)) {                                       |     ✅      | forbidden patterns, logs any files    |  72   |
| -------- console.error(`Forbidden DB connection in ${file}`);              |     ✅      | that don't clear the checks           |  73   |
| -------- forbiddenFound = true;                                            |     ✅      | and updates forbiddenFound if needed. |  74   |
| ---- }                                                                     |     ✅      | •                                     |  75   |
| }                                                                          |     ✅      | •                                     |  76   |
| •                                                                          |      •      | •                                     |  77   |
| **if (forbiddenFound)** {                                                  |     ✅      | updated "singletonViolation"          |  78   |
| ---- process.exit(1);                                                      |     ❌      | to "forbiddenFound".                  |  79   |
| } else {                                                                   |     ❌      | •                                     |  80   |
| ---- console.log("DB singleton and connection checks passed.");            |     ❌      | •                                     |  81   |
| }                                                                          |     ❌      | •                                     |  82   |

## Testing Found At:

.github/workflows/db-integrity-test.yml
\_\_tests\_\_/tmp-forbidden.js
