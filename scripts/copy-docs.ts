import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Resolve __dirname in ES Modules context
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const srcDir = path.resolve(__dirname, '../src/docs');
const destDir = path.resolve(__dirname, '../docs');

console.log(`Postbuild: Copying raw markdown files from ${srcDir} to ${destDir}...`);

try {
  if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
  }

  if (fs.existsSync(srcDir)) {
    const files = fs.readdirSync(srcDir);
    let count = 0;
    for (const file of files) {
      if (file.endsWith('.md')) {
        const srcFile = path.join(srcDir, file);
        const destFile = path.join(destDir, file);
        fs.copyFileSync(srcFile, destFile);
        console.log(`  [✓] Copied: ${file}`);
        count++;
      }
    }
    console.log(`Postbuild: Successfully copied ${count} documentation files.`);
  } else {
    console.error(`Postbuild Error: Source directory ${srcDir} does not exist!`);
    process.exit(1);
  }
} catch (error) {
  console.error('Postbuild Error failed to copy documentation files:', error);
  process.exit(1);
}
