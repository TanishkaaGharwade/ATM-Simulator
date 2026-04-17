import fs from 'fs';
let code = fs.readFileSync('src/App.tsx', 'utf-8');

// Fix double classes
code = code.replace(/text-base text-xl/g, 'text-xl');
code = code.replace(/text-sm text-base/g, 'text-base');
code = code.replace(/text-\[13px\]/g, 'text-base');
code = code.replace(/text-\[0.6rem\]/g, 'text-xs');
code = code.replace(/text-\[0.7rem\]/g, 'text-sm');

fs.writeFileSync('src/App.tsx', code);
console.log('Fixed double classes!');
