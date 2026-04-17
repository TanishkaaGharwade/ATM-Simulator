import { readFileSync, writeFileSync } from 'fs';
let code = readFileSync('src/App.tsx', 'utf-8');

code = code.replace(/gap-\[15px\] justify-center bg-keypad-bg p-6/g, 'gap-[10px] justify-center bg-keypad-bg p-4');
code = code.replace(/w-\[70px\] h-\[50px\]/g, 'w-[60px] h-[40px]');
code = code.replace(/w-full h-\[45px\] md:h-\[50px\]/g, 'w-full h-[40px]');

writeFileSync('src/App.tsx', code);
