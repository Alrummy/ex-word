const fs = require('fs');
const path = require('path');
// The punchline is that even a single word can be exhausting.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'entry.txt'), 'exhausting\n');
