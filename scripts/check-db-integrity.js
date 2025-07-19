import fs from "fs"; 
import path from "path";
import { fileURLToPath } from "url";

const getRootOfProject = () => {
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);
  return path.resolve(__dirname, "..");
};

const ProjectRoot = getRootOfProject();

const allowedFiles = ["app.js", "dbSetup.js"];

const forbiddenPatterns = [
  /setupDatabase\s*\(/,
  /new\s+Database\s*\(/,
  /pg-promise/,
  /pgp\(/,
  /require\(['"]pg-promise['"]\)/,
];

const excludedDirs = ["node_modules", "scripts", "test"];

const fileIsNotInExcludedDirs = !excludedDirs.includes(file);

const fileIsExplicitlyAllowed = (file.endsWith(".js") && allowedFiles.includes(file));

function getAllJsFiles(dir, fileList = []) {
  const files = fs.readdirSync(dir);
  files.forEach((file) => {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {

      if (fileIsNotInExcludedDirs) {
        getAllJsFiles(fullPath, fileList);
      }

    } else if (fileIsExplicitlyAllowed) {
      fileList.push(fullPath);
    }
  });
  return fileList;
}

let forbiddenFound = false;

const jsFiles = getAllJsFiles(ProjectRoot);

jsFiles.forEach((file) => {
  let content = fs.readFileSync(file, "utf8");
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