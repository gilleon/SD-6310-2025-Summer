import fs from "fs";
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";

// --- Singleton check (from check-db-singleton.js) ---

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ROOT = path.resolve(__dirname, "..");
const DB_SETUP = path.join(ROOT, "dbSetup.js");

// Additional forbidden patterns and allowed files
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

// --- DB connection check (inline or import your logic here) ---
// Example: try to connect to the DB using dbSetup.js
let dbConnectionError = false;
try {
  const dbSetupUrl = pathToFileURL(path.join(ROOT, "dbSetup.js")).href;
  const dbSetup = await import(dbSetupUrl);
  const db = dbSetup.default;
  // Try a simple query to test the connection
  await db.one("SELECT 1");
  console.log("Database connection successful.");
  // Close the pg-promise connection pool if possible
  if (db.$pdb && db.$pdb.$config && db.$pdb.$config.pgp) {
    db.$pdb.$config.pgp.end();
  } else if (db.$config && db.$config.pgp) {
    db.$config.pgp.end();
  }
} catch (err) {
  console.error("Database connection failed:", err.message);
  dbConnectionError = true;
}

if (singletonViolation || dbConnectionError) {
  process.exit(1);
} else {
  console.log("DB singleton and connection checks passed.");
}
