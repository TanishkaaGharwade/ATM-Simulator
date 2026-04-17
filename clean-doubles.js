import fs from 'fs';
let code = fs.readFileSync('src/App.tsx', 'utf-8');

code = code.replace(/text-5xl text-6xl/g, 'text-6xl');
code = code.replace(/text-3xl text-4xl/g, 'text-4xl');
code = code.replace(/text-4xl text-5xl/g, 'text-5xl');
code = code.replace(/text-xl text-2xl/g, 'text-2xl');
code = code.replace(/text-2xl text-3xl/g, 'text-3xl');
code = code.replace(/text-lg text-xl/g, 'text-xl');

fs.writeFileSync('src/App.tsx', code);
