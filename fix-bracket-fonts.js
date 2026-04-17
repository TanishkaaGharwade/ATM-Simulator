import fs from 'fs';

let code = fs.readFileSync('src/App.tsx', 'utf-8');

code = code.replace(/text-\[10px\]/g, 'text-base');
code = code.replace(/text-\[0\.6rem\]/g, 'text-base');
code = code.replace(/text-\[0\.75rem\]/g, 'text-lg');

fs.writeFileSync('src/App.tsx', code);
console.log('Fixed brackets text size');
