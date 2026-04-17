import { readFileSync, writeFileSync } from 'fs';
let code = readFileSync('src/App.tsx', 'utf-8');
code = code.replace(/h-\[400px\]/g, 'h-[460px]');
code = code.replace(/h-\[480px\] md:h-\[480px\]/g, 'h-[520px] md:h-[520px]');
writeFileSync('src/App.tsx', code);
