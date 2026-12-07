import fs from 'node:fs';
import path from 'node:path';

const ENTRY_LINE = "Indonesia: 17,500 emerald islands bridging ancient volcanic majesty, vibrant biodiversity, and over seven hundred living cultures into one beating, welcoming heart.";

function readEntry() {
  const readmePath = path.resolve('README.md');
  if (fs.existsSync(readmePath)) {
    try {
      const readmeContent = fs.readFileSync(readmePath, 'utf8');
      const lines = readmeContent.split(/\r?\n/);
      let entryLine = '';
      for (let i = 0; i < lines.length; i++) {
        if (lines[i].trim() === '# Indonesia in One Line') {
          for (let j = i + 1; j < lines.length; j++) {
            if (lines[j].trim() !== '') {
              entryLine = lines[j].trim();
              break;
            }
          }
          break;
        }
      }
      if (entryLine) {
        return entryLine;
      }
    } catch {
      // Ignore read errors, fall back to constant
    }
  }
  return ENTRY_LINE;
}

function main() {
  const entryLine = readEntry();
  console.log(entryLine);

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (outputDir) {
    try {
      fs.mkdirSync(outputDir, { recursive: true });
      const readmePath = path.resolve('README.md');
      if (fs.existsSync(readmePath)) {
        fs.copyFileSync(readmePath, path.join(outputDir, 'README.md'));
      }
      const licensePath = path.resolve('LICENSE');
      if (fs.existsSync(licensePath)) {
        fs.copyFileSync(licensePath, path.join(outputDir, 'LICENSE'));
      }
      const dossier = { entry: entryLine };
      fs.writeFileSync(
        path.join(outputDir, 'dossier.json'),
        JSON.stringify(dossier, null, 2) + '\n',
        'utf8'
      );
    } catch {
      // Ensure failure during output directory operations doesn't crash program
    }
  }
}

main();
