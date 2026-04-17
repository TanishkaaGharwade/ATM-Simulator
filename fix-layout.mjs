import { readFileSync, writeFileSync } from 'fs';
let code = readFileSync('src/App.tsx', 'utf-8');

// Force fixed rigid sizes for scaling
code = code.replace(/w-full max-w-\[1100px\] min-h-\[800px\]/g, 'w-[1100px] h-[800px]');
code = code.replace(/grid-cols-1 md:grid-cols-\[1fr_1\.5fr\]/g, 'grid-cols-[1fr_1.5fr]');
code = code.replace(/flex col-span-2 md:col-span-2/g, 'col-span-2');
code = code.replace(/md:flex-row/g, 'flex-row');
code = code.replace(/w-full md:w-\[700px\]/g, 'w-[700px]');
code = code.replace(/grid-cols-1 lg:grid-cols-\[2fr_1\.2fr\]/g, 'grid-cols-[2fr_1.2fr]');

writeFileSync('src/App.tsx', code);
