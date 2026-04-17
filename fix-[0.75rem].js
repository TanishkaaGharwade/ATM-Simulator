import fs from 'fs';

let code = fs.readFileSync('src/App.tsx', 'utf-8');

code = code.replace(/text-\[0\.75rem\]/g, 'text-xs');

fs.writeFileSync('src/App.tsx', code);
