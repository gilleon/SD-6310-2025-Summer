import fs from 'fs';
import path from 'path';

const allowedFiles = ['app.js', 'dbSetup.js'];
const forbiddenPatterns = [/setupDatabase\s*\(/, /new\s+Database\s*\(/];
const excludedDirs = ['node_modules', 'scripts', 'test'];

function getAllJsFiles(dir, fileList = []) {
  const files = fs.readdirSync(dir);
  files.forEach(file => {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      if (!excludedDirs.includes(file)) {
        getAllJsFiles(fullPath, fileList);
      }
    } else if (file.endsWith('.js') && !allowedFiles.includes(file)) {
      fileList.push(fullPath);
    }
  });
  return fileList;
}

const rootDir = path.resolve(process.cwd());
const jsFiles = getAllJsFiles(rootDir);

let forbiddenFound = false;

jsFiles.forEach(file => {
  const content = fs.readFileSync(file, 'utf8');
  forbiddenPatterns.forEach(pattern => {
    if (pattern.test(content)) {
      console.error(`Forbidden DB connection found in: ${file}`);
      forbiddenFound = true;
    }
  });
});

if (forbiddenFound) {
  process.exit(1);
} else {
  console.log('No forbidden DB connections found.');
}
