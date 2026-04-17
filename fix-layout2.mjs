import { readFileSync, writeFileSync } from 'fs';
let code = readFileSync('src/App.tsx', 'utf-8');

code = code.replace(/md:col-span-2 flex flex-col flex-row/g, 'col-span-2 flex flex-row');
code = code.replace(/hidden md:flex/g, 'flex');
code = code.replace(/p-0 md:p-4/g, 'm-0 p-0');
code = code.replace(/p-6 md:p-10/g, 'p-10');
code = code.replace(/gap-6 md:gap-8/g, 'gap-8');
code = code.replace(/gap-8 md:gap-10/g, 'gap-10');
code = code.replace(/pt-4 md:pt-6/g, 'pt-6');

writeFileSync('src/App.tsx', code);
