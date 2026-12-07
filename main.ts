import fs from 'node:fs';
import path from 'node:path';

function readEntry(): string {
  const readmePath = path.resolve('README.md');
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

  if (!entryLine) {
    const nonBadgeLines = lines.filter(l => !l.startsWith('[![') && l.trim() !== '' && !l.startsWith('#') && !l.includes('Made on [make.fun]'));
    entryLine = nonBadgeLines[0] ? nonBadgeLines[0].trim() : '';
  }

  return entryLine;
}

function main() {
  const entryLine = readEntry();
  console.log(entryLine);

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (outputDir) {
    fs.mkdirSync(outputDir, { recursive: true });
    fs.copyFileSync('README.md', path.join(outputDir, 'README.md'));
    if (fs.existsSync('LICENSE')) {
      fs.copyFileSync('LICENSE', path.join(outputDir, 'LICENSE'));
    }
    const dossier = { entry: entryLine };
    fs.writeFileSync(
      path.join(outputDir, 'dossier.json'),
      JSON.stringify(dossier, null, 2) + '\n',
      'utf8'
    );
  }
}

main();
