import { readFileSync, writeFileSync } from 'fs';
let code = readFileSync('src/App.tsx', 'utf-8');

code = code.replace(/h-\[540px\] md:h-\[540px\]/g, 'h-[540px]');
code = code.replace(/border-\[12px\] md:border-\[16px\]/g, 'border-[16px]');
code = code.replace(/p-4 md:p-8/g, 'p-8');
code = code.replace(/text-\[0\.65rem\] md:text-\[0\.7rem\]/g, 'text-[0.7rem]');
code = code.replace(/w-\[60px\] h-\[45px\] md:w-\[70px\] md:h-\[50px\]/g, 'w-[70px] h-[50px]');
code = code.replace(/md:rounded-\[4px\]/g, 'rounded-[4px]');
code = code.replace(/gap-3 md:gap-\[15px\]/g, 'gap-[15px]');
code = code.replace(/p-4 md:p-6/g, 'p-6');
code = code.replace(/text-\[12px\] md:text-sm/g, 'text-sm');
code = code.replace(/text-\[10px\] md:text-\[12px\]/g, 'text-[12px]');
code = code.replace(/mt-4 md:mt-0/g, 'mt-0');
code = code.replace(/text-lg md:text-2xl/g, 'text-2xl');

writeFileSync('src/App.tsx', code);
