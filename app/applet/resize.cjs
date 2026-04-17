const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');
code = code.replace(/h-\[400px\]/g, 'h-[480px]');
code = code.replace(/h-\[480px\] md:h-\[480px\]/g, 'h-[560px] md:h-[560px]');
// The left and right side hardware button columns should scale to match
fs.writeFileSync('src/App.tsx', code);
