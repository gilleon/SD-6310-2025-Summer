import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const getRootOfProject = () => {
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);
  return path.resolve(__dirname, "..");
};

const projectRoot = getRootOfProject();

const allowedFiles = ["app.js", "dbSetup.js"];
const excludedDirs = ["node_modules", "scripts", "test"];
const forbiddenPatterns = [
  /setupDatabase\s*\(/,
  /new\s+Database\s*\(/,
  /pg-promise/,
  /pgp\(/,
  /require\(['"]pg-promise['"]\)/,
];

const isExcludedDir = (dirName) => excludedDirs.includes(dirName);
const isAcceptedDir = (dirName) => !isExcludedDir(dirName);
const isCandidateJsFile = (fileName) =>
  fileName.endsWith(".js") && !allowedFiles.includes(fileName);

function getAllJsFiles(dir, fileList = []) {
  for (const dirPath of fs.readdirSync(dir, { withFileTypes: true })) {
    const { name } = dirPath;
    const fullPath = path.join(dir, dirPath.name);

    if (dirPath.isDirectory()) {
      // if not excluded, recursively get files from subdirectories
      if (isAcceptedDir(name)) {
        getAllJsFiles(fullPath, fileList);
      }

      continue;
    }

    if (isCandidateJsFile(name)) {
      fileList.push(fullPath);
    }
  }

  return fileList;
}

function hasForbiddenPattern(filePath) {
  const content = fs
    .readFileSync(filePath, "utf8")
    .replace(/\/\/.*$/gm, "")
    .replace(/\/\*[\s\S]*?\*\//g, "");

  return forbiddenPatterns.some((pattern) => pattern.test(content));
}

const jsFiles = getAllJsFiles(projectRoot);
let forbiddenFound = false;

for (const file of jsFiles) {
  if (hasForbiddenPattern(file)) {
    console.error(`Forbidden DB connection in ${file}`);
    forbiddenFound = true;
  }
}

if (forbiddenFound) {
  process.exit(1);
} else {
  console.log("DB singleton and connection checks passed.");
}
