import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ROOT = path.resolve(__dirname, "..");
const DB_SETUP = path.join(ROOT, "dbSetup.js");

const allowedFiles = ["app.js", "dbSetup.js"];
const forbiddenPatterns = [
  /setupDatabase\s*\(/,
  /new\s+Database\s*\(/,
  /pg-promise/,
  /pgp\(/,
  /require\(['"]pg-promise['"]\)/,
];
const excludedDirs = ["node_modules", "scripts", "test"];

function getAllJsFiles(dir, fileList = []) {
  const files = fs.readdirSync(dir);
  files.forEach((file) => {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      if (!excludedDirs.includes(file)) {
        getAllJsFiles(fullPath, fileList);
      }
    } else if (file.endsWith(".js") && !allowedFiles.includes(file)) {
      fileList.push(fullPath);
    }
  });
  return fileList;
}

const jsFiles = getAllJsFiles(ROOT);

let forbiddenFound = false;

jsFiles.forEach((file) => {
  let content = fs.readFileSync(file, "utf8");
  // Remove single-line and multi-line comments
  content = content
    .replace(/\/\/.*$/gm, "")
    .replace(/\/\*[\s\S]*?\*\//g, "");
  forbiddenPatterns.forEach((pattern) => {
    if (pattern.test(content)) {
      console.error(`Forbidden DB connection found in: ${file}`);
      forbiddenFound = true;
    }
  });
});

let singletonViolation = forbiddenFound;

if (singletonViolation) {
  process.exit(1);
} else {
  console.log("DB singleton and connection checks passed.");
}