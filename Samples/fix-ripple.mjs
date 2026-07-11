import fs from 'fs';

const RIPPLE_LINES = [
  `        <div className="okala-ripple-1 absolute rounded-full pointer-events-none" style={{ border: "1px solid white", top: "50%", left: "50%", transform: "translate(-50%, -50%)" }} />`,
  `        <div className="okala-ripple-2 absolute rounded-full pointer-events-none" style={{ border: "1px solid white", top: "50%", left: "50%", transform: "translate(-50%, -50%)" }} />`
].join('\n');

function processFile(filePath) {
  const lines = fs.readFileSync(filePath, 'utf8').split('\n');
  const out = [];
  let i = 0;
  let changeCount = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Check if this is a Loading block condition line
    const isLoadingBlock = /state === "Loading"/.test(line) && line.trim().startsWith('if (');

    if (isLoadingBlock) {
      // Emit the condition line
      out.push(line);
      i++;
      // Next line should be `    return (`
      out.push(lines[i]); i++;
      // Next line is the outermost div opening
      const outerDivLine = lines[i];
      out.push(outerDivLine);
      i++;

      // Now push the ripple divs
      out.push(RIPPLE_LINES);
      changeCount++;

      // Continue with the rest of the block, fixing opacity-50 on Okala div
      let foundOkala = false;
      while (i < lines.length) {
        let l = lines[i];

        // Fix Okala div: remove opacity-50, add z-10
        if (!foundOkala && l.includes('data-name="Okala"') && l.includes('opacity-50')) {
          l = l.replace(' opacity-50', '');
          // add z-10 before the closing quote before data-name="Okala"
          l = l.replace(/"( data-name="Okala")/, ' z-10"$1');
          foundOkala = true;
          changeCount++;
        }

        out.push(l);
        i++;

        // End of block: line is `    );`
        if (l.trim() === ');') break;
      }
    } else {
      out.push(line);
      i++;
    }
  }

  const result = out.join('\n');
  fs.writeFileSync(filePath, result);
  console.log(`${filePath}: ${changeCount} changes applied`);
}

processFile('/workspaces/default/code/src/imports/Button/ButtonLarge.tsx');
processFile('/workspaces/default/code/src/imports/Button/ButtonMedium.tsx');
processFile('/workspaces/default/code/src/imports/Button/ButtonSmall.tsx');
