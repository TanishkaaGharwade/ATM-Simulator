import { readFileSync, writeFileSync } from 'fs';
let code = readFileSync('src/App.tsx', 'utf-8');

// 1. Shift hardware buttons down
code = code.replace(
  /className="hidden md:flex flex-col justify-between h-\[460px\] py-6 relative z-20"/g,
  'className="hidden md:flex flex-col justify-between h-[460px] py-6 relative z-20 mt-[30px]"'
);

// 2. Shift inner menu option containers down
code = code.replace(
  /className="absolute top-1\/2 -translate-y-1\/2 left-0 w-full h-\[460px\] py-6 px-2 md:px-3 flex flex-col justify-between pointer-events-none z-10"/g,
  'className="absolute top-1/2 -translate-y-1/2 left-0 w-full h-[460px] py-6 px-2 md:px-3 flex flex-col justify-between pointer-events-none z-10 mt-[30px]"'
);

// 3. Increase font size of "Select Login Method"
code = code.replace(
  /className="text-xs md:text-sm font-bold text-white mb-0.5 uppercase tracking-widest mt-1">\n\s*Select Login Method/g,
  'className="text-sm md:text-lg font-bold text-white mb-0.5 uppercase tracking-widest mt-1">\\n                Select Login Method'
);

// 4. Increase font size of Hindi "लॉगिन विधि चुनें"
code = code.replace(
  /className="text-\[10px\] md:text-xs opacity-90 uppercase tracking-widest text-text-primary mt-1">\n\s*लॉगिन विधि चुनें/g,
  'className="text-xs md:text-sm opacity-90 uppercase tracking-widest text-text-primary mt-1">\\n                लॉगिन विधि चुनें'
);

writeFileSync('src/App.tsx', code);
